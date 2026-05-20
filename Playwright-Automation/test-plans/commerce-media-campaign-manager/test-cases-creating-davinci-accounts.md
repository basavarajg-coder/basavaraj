# Test Cases: Creating DaVinci Commerce Accounts

**Test plan:** `test-plan-creating-davinci-accounts.md`  
**Source documentation:** [Creating DaVinci Accounts](https://docs.davincicommerce.ai/commerce-media-campaign-manager/Creating-DaVinci-Accounts)  
**Feature file (automation):** `tests/commerce-media-campaign-manager/features/Accounts/creating-davinci-account.feature`  
**Last updated:** 2026-05-19

---

## Test case summary

| Test Case ID | Title | Priority | Type | Automated |
|--------------|-------|----------|------|-------------|
| TC-DAV-ACC-001 | Create DaVinci Commerce account — happy path | P0 | Functional | Yes |
| TC-DAV-ACC-002 | Verify new account on All Accounts (Content Studio) | P0 | Functional | Partial* |
| TC-DAV-ACC-003 | Open Retail Media campaigns from new account | P0 | Functional | Yes |
| TC-DAV-ACC-004 | Add people to DaVinci Commerce account | P0 | Functional | No |
| TC-DAV-ACC-005 | Cancel account creation — no account created | P1 | Functional | Yes |
| TC-DAV-ACC-006 | Validation — all required fields empty | P1 | Negative | Yes |
| TC-DAV-ACC-007 | Validation — missing Advertiser Account Name | P1 | Negative | Yes |
| TC-DAV-ACC-008 | Validation — missing Select Retailer | P1 | Negative | Yes |
| TC-DAV-ACC-009 | Account type switches form fields | P1 | UI | Yes |
| TC-DAV-ACC-010 | Duplicate advertiser account name | P2 | Negative | No |
| TC-DAV-ACC-011 | Non-admin cannot create account | P0 | Security | No |
| TC-DAV-ACC-012 | Non-admin cannot add people | P1 | Security | No |
| TC-DAV-ACC-013 | Multiple accounts under same retailer | P2 | Functional | No |
| TC-DAV-ACC-014 | Add people — invalid email | P1 | Negative | No |
| TC-DAV-ACC-015 | Add people — duplicate user | P2 | Negative | No |
| TC-DAV-ACC-016 | Help tooltips on Add New Account form | P3 | UI | No |

\*Campaign Manager accounts are listed in **Commerce Media Campaign Manager** (`/retailmedia/advertisers`), not Content Studio All Accounts. TC-DAV-ACC-002 is validated via CMCM in automation.

---

## UI reference (form labels)

| Documentation label | Live UI label (typical) |
|---------------------|-------------------------|
| DaVinci Commerce | **Campaign Manager** (radio on Add New Account) |
| Jivox IQ | **Content Studio** (radio) |
| Add DaVinci Commerce Account | **+ Add DaVinci Account** / **Add DaVinci Commerce Account** |

---

## TC-DAV-ACC-001 — Create DaVinci Commerce account (happy path)

| Field | Value |
|-------|--------|
| **Priority** | P0 |
| **Type** | Functional |
| **Module** | Accounts → Add New Account |
| **Automation** | `Scenario: TC-DAV-ACC-001 Admin creates a DaVinci Commerce account with required fields` |

### Objective

Verify an admin user can create a new DaVinci Commerce (Campaign Manager) advertiser account using only required fields.

### Preconditions

1. User has **Admin** role with permission to create accounts.
2. User is logged in to DaVinci Commerce / Jivox IQ.
3. Target **retailer organization** exists in **Select Retailer** dropdown.
4. No active session conflict (sequential execution).

### Test data

| Field | Value |
|-------|--------|
| Account type | Campaign Manager (DaVinci Commerce) |
| Advertiser Account Name | `AutoDaVinci<timestamp>` (unique per run) |
| Select Retailer | `DaVinciAutomation` (or env `organization`) |
| Link GCM Advertiser Account | Not set (optional) |

### Test steps

| Step | Action |
|------|--------|
| 1 | Open **Commerce Content Studio** from platform home (`/home`). |
| 2 | Navigate to **All Accounts** (`/accounts/allaccounts`). |
| 3 | Click **Add New Account** (header CTA). |
| 4 | Verify URL contains `/accounts/newaccount` and form heading **Add New Account** is visible. |
| 5 | Under **Select Account Type**, select **Campaign Manager** (DaVinci Commerce). |
| 6 | Enter unique name in **Advertiser Account Name** * |
| 7 | Open **Select Retailer** and select the test retailer organization. |
| 8 | Click **Add DaVinci Commerce Account** (primary submit). |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Success notification appears (e.g. account created successfully). |
| E2 | No error banner remains on the form. |
| E3 | User can proceed to account listing (All Accounts or CMCM advertisers hub). |
| E4 | New account is persisted (verifiable in TC-DAV-ACC-002 / CMCM search). |

### Post-conditions

- New advertiser account exists under selected retailer.
- Account can be used for CMCM campaign workflows (after media channel setup).

---

## TC-DAV-ACC-002 — Verify new account appears in account listing

| Field | Value |
|-------|--------|
| **Priority** | P0 |
| **Type** | Functional |
| **Module** | Commerce Media Campaign Manager → Advertisers |
| **Depends on** | TC-DAV-ACC-001 |

### Objective

Confirm the newly created DaVinci Commerce account is discoverable after creation.

### Preconditions

1. TC-DAV-ACC-001 completed successfully.
2. **Advertiser Account Name** from TC-DAV-ACC-001 is known.

### Test data

| Field | Value |
|-------|--------|
| Search term | Same as Advertiser Account Name from TC-DAV-ACC-001 |

### Test steps

| Step | Action |
|------|--------|
| 1 | Open **Commerce Media Campaign Manager** from platform home. |
| 2 | Land on advertisers hub (`/retailmedia/advertisers`). |
| 3 | Enter account name in **Search** and submit. |
| 4 | Locate advertiser card for the created account. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Advertisers page header loads (Commerce Media Campaign Manager). |
| E2 | Search returns a card matching the created account name (`data-testid="advertiser-name-{key}"`). |
| E3 | Card is clickable and represents the new advertiser instance. |

### Notes

- Per product behavior, **Campaign Manager** accounts do **not** appear on Content Studio **All Accounts**; verification is on **CMCM advertisers** page.

---

## TC-DAV-ACC-003 — Navigate to Retail Media campaigns from new account

| Field | Value |
|-------|--------|
| **Priority** | P0 |
| **Type** | Functional |
| **Module** | CMCM → Retail Media Campaigns |
| **Automation** | `Scenario: TC-DAV-ACC-003 Open DaVinci Commerce campaigns from newly created account` |
| **Depends on** | TC-DAV-ACC-001 |

### Objective

Verify user can open the campaign execution environment for a newly created DaVinci Commerce account.

### Preconditions

1. Account from TC-DAV-ACC-001 exists and is visible on CMCM advertisers page.

### Test steps

| Step | Action |
|------|--------|
| 1 | On CMCM advertisers page, search for the new account. |
| 2 | Click the **advertiser card** for the new account. |
| 3 | If a new browser tab opens, switch to it. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | URL matches `/retailmedia/{accountId}/campaign`. |
| E2 | Page title or breadcrumb indicates **Campaigns**. |
| E3 | **Create Campaign** control is visible. |
| E4 | Campaign list shell loads (table/grid or empty state). |

---

## TC-DAV-ACC-004 — Add people to DaVinci Commerce account

| Field | Value |
|-------|--------|
| **Priority** | P0 |
| **Type** | Functional |
| **Module** | All Accounts → Account card → Add People |
| **Automation** | Not automated |

### Objective

Verify admin can grant another user access to the DaVinci Commerce account with a defined role.

### Preconditions

1. DaVinci Commerce account exists (from TC-DAV-ACC-001).
2. Logged in as **Admin**.
3. Invitee email exists in organization and is not already on the account.

### Test data

| Field | Value |
|-------|--------|
| User email | Valid user email (e.g. `testuser+<id>@jivox.com`) |
| User role | Valid role from org (e.g. Advertiser, Viewer — per User Role doc) |

### Test steps

| Step | Action |
|------|--------|
| 1 | Navigate to **All Accounts** (`/accounts/allaccounts`). |
| 2 | Search for the DaVinci account card. |
| 3 | Click **Add People** icon on the account card. |
| 4 | Enter **email** in the input field. |
| 5 | Select **role** from dropdown. |
| 6 | Submit / confirm addition. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Confirmation message indicates user was added. |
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
| 1 | Open **Add New Account**. |
| 2 | Select **Campaign Manager**. |
| 3 | Enter advertiser name and select retailer. |
| 4 | Click **× Cancel**. |
| 5 | Open CMCM advertisers page and search for the entered name. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | User returns to previous view (e.g. All Accounts). |
| E2 | Account name does **not** appear in CMCM search results. |
| E3 | No success toast for account creation. |

---

## TC-DAV-ACC-006 — Validation when all required fields are empty

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Type** | Negative |
| **Module** | Add New Account |
| **Automation** | `Scenario: TC-DAV-ACC-006 Validation when required fields are empty` |

### Objective

Verify submit is blocked when required fields are not filled.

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
| E2 | Validation message shown (inline, banner, or `required` state). |
| E3 | User remains on `/accounts/newaccount`. |

---

## TC-DAV-ACC-007 — Validation when Advertiser Account Name is missing

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Type** | Negative |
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
| **Automation** | `Scenario: TC-DAV-ACC-008 Validation when Select Retailer is missing` |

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

### Expected results

**Document one of:**

| Option | Expected result |
|--------|-----------------|
| A | Second attempt shows duplicate-name error; only one account exists. |
| B | Both accounts created with distinct IDs (duplicates allowed). |

Record actual behavior in test report and align automation assertion.

---

## TC-DAV-ACC-011 — Non-admin cannot create DaVinci account

| Field | Value |
|-------|--------|
| **Priority** | P0 |
| **Type** | Security / Access control |
| **Automation** | No |

### Objective

Ensure only admin users can create DaVinci Commerce accounts.

### Preconditions

Logged in as **non-admin** user (no account-creation permission).

### Test steps

| Step | Action |
|------|--------|
| 1 | Navigate to Accounts area. |
| 2 | Verify **Add New Account** visibility. |
| 3 | Attempt direct navigation to `/accounts/newaccount`. |
| 4 | If form loads, attempt submit with valid data. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | **Add New Account** hidden, disabled, or access denied. |
| E2 | No new account created in CMCM or All Accounts. |

---

## TC-DAV-ACC-012 — Non-admin cannot add people

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Type** | Security |
| **Automation** | No |

### Preconditions

Non-admin logged in; existing DaVinci account visible on All Accounts.

### Test steps

| Step | Action |
|------|--------|
| 1 | Locate DaVinci account card. |
| 2 | Attempt **Add People**. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | **Add People** not available, or action rejected with permission error. |
| E2 | No user added to account. |

---

## TC-DAV-ACC-013 — Multiple DaVinci accounts under same retailer

| Field | Value |
|-------|--------|
| **Priority** | P2 |
| **Type** | Functional |
| **Automation** | No |

### Objective

Verify documentation claim: multiple DaVinci Commerce accounts allowed per retailer organization.

### Test data

| Account | Advertiser Account Name | Retailer |
|---------|-------------------------|----------|
| 1 | `MultiDavinci_A<timestamp>` | Same retailer |
| 2 | `MultiDavinci_B<timestamp>` | Same retailer |

### Test steps

| Step | Action |
|------|--------|
| 1 | Create account 1 under retailer R. |
| 2 | Create account 2 under retailer R. |
| 3 | Search CMCM for each name. |
| 4 | Open campaigns for each account. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Both accounts appear in CMCM search. |
| E2 | Distinct account IDs in URLs. |
| E3 | Both open `/retailmedia/{id}/campaign` successfully. |

---

## TC-DAV-ACC-014 — Add people with invalid email

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Type** | Negative |
| **Automation** | No |

### Test data

| Field | Value |
|-------|--------|
| Email | `not-an-email` |

### Test steps

| Step | Action |
|------|--------|
| 1 | Open **Add People** on DaVinci account card. |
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
| **Automation** | No |

### Test steps

| Step | Action |
|------|--------|
| 1 | Add user `user@example.com` with role R to account. |
| 2 | Repeat Add People with same email and role. |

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

| Documentation step | Test case IDs |
|--------------------|---------------|
| Admin prerequisite | TC-DAV-ACC-011 |
| Add New Account navigation | TC-DAV-ACC-001, 005, 006–009 |
| Select DaVinci Commerce / Campaign Manager | TC-DAV-ACC-001, 009 |
| Advertiser Account Name | TC-DAV-ACC-001, 006, 007, 010 |
| Select Retailer | TC-DAV-ACC-001, 006, 008, 013 |
| Submit — Add DaVinci Commerce Account | TC-DAV-ACC-001, 002 |
| Verify listing | TC-DAV-ACC-002 |
| Open campaigns environment | TC-DAV-ACC-003 |
| Adding people | TC-DAV-ACC-004, 012, 014, 015 |
| Cancel | TC-DAV-ACC-005 |
| Multiple accounts per retailer | TC-DAV-ACC-013 |
| Help / UX | TC-DAV-ACC-016 |

---

## Execution checklist (manual / QA sign-off)

| Test Case ID | QA3 | QA4 | Pass/Fail | Notes |
|--------------|-----|-----|-----------|-------|
| TC-DAV-ACC-001 | ☐ | ☐ | | |
| TC-DAV-ACC-002 | ☐ | ☐ | | |
| TC-DAV-ACC-003 | ☐ | ☐ | | |
| TC-DAV-ACC-004 | ☐ | ☐ | | |
| TC-DAV-ACC-005 | ☐ | ☐ | | |
| TC-DAV-ACC-006 | ☐ | ☐ | | |
| TC-DAV-ACC-007 | ☐ | ☐ | | |
| TC-DAV-ACC-008 | ☐ | ☐ | | |
| TC-DAV-ACC-009 | ☐ | ☐ | | |
| TC-DAV-ACC-010 | ☐ | ☐ | | |
| TC-DAV-ACC-011 | ☐ | ☐ | | |
| TC-DAV-ACC-012 | ☐ | ☐ | | |
| TC-DAV-ACC-013 | ☐ | ☐ | | |
| TC-DAV-ACC-014 | ☐ | ☐ | | |
| TC-DAV-ACC-015 | ☐ | ☐ | | |
| TC-DAV-ACC-016 | ☐ | ☐ | | |

---

## Related follow-on test suites (out of scope)

| Area | Test plan |
|------|-----------|
| Media channel create/sync | `test-plans/davinci-accounts/test-plan-media-channel-creation.md` |
| CMCM advertisers hub | `test-plans/commerce-media-campaign-manager/test-plan-managing-accounts.md` |
| Campaign creation | `test-plans/davinci-accounts/test-plan-campaign-creation-*.md` |
