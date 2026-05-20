# Test Plan: Creating DaVinci Commerce Accounts

**Source documentation:** [Creating DaVinci Accounts](https://docs.davincicommerce.ai/commerce-media-campaign-manager/Creating-DaVinci-Accounts)  
**Related (Jivox mirror):** [Creating DaVinci Commerce Accounts](https://docs.jivox.com/davinci-commerce-ai/Creating-DaVinci-Accounts)  
**Platform knowledge:** `platform-knowledge/features/davinci-account.md`

## Test Type

**UI Tests** — Jivox IQ / Commerce Media Campaign Manager (account administration)

## Feature Name

**Creating DaVinci Commerce Accounts**

## Overview

This test plan validates admin workflows to **create DaVinci Commerce (advertiser) accounts**, **assign users**, and **verify post-creation access** from the Jivox IQ Accounts area. DaVinci Commerce accounts are the campaign execution layer used by advertisers/agencies; they depend on retailer Template Accounts for creative templates.

**In scope:**

- Navigate to Add New Account (`/accounts/newaccount`)
- Create account with account type **DaVinci Commerce**
- Form validation (required fields, cancel)
- Verify new account on All Accounts page
- Add people to the new account (admin only)
- Open DaVinci Commerce from account card (navigation to campaigns hub)
- Access control (admin vs non-admin)

**Out of scope (separate test plans):**

- Media channel creation/sync — see `test-plans/davinci-accounts/test-plan-media-channel-creation.md`
- Campaign creation — see `test-plans/davinci-accounts/test-plan-campaign-creation-*.md`
- CMCM advertisers hub search — see `test-plans/commerce-media-campaign-manager/test-plan-managing-accounts.md`
- Full advertiser onboarding (product feeds, campaign approval settings) — smoke references only

## Preconditions / Test Data

### Roles and access

| Role | Requirement |
|------|-------------|
| Admin | Required for create account, add people |
| Non-admin | Used for negative access tests |

### Environment

- **Environment:** QA3 / QA4 (or `TEST_ENV` from `src/framework/env-loader.ts`)
- **Base URL:** From `config/environments/<env>.ts`
- **Admin credentials:** `credentials.username` / `credentials.password` (admin role)
- **Non-admin credentials:** Separate user without account-creation rights
- **Retailer organization:** Known org name visible in **Select Retailer** dropdown (e.g. test retailer org)

### Test data

| Data item | Notes |
|-----------|--------|
| Advertiser account name | Unique per run, e.g. `Auto_DaVinci_<timestamp>` |
| User email (add people) | Valid user in org; not already on account |
| User role | Role from org config (e.g. Advertiser, Viewer — per User Role doc) |

### Session management

- Platform uses **server-side sessions** — same user cannot run parallel logins across browsers
- Tag tests: `@sequential`, `@login`
- Run account-creation tests **sequentially**

## Application flow (from documentation)

```
Admin login
    → All Accounts (/accounts/allaccounts)
    → Add New Account (/accounts/newaccount)
    → Select Account Type: DaVinci Commerce
    → Enter Advertiser Account Name + Select Retailer
    → Add DaVinci Commerce Account
    → Success → account card on All Accounts
    → (Optional) Add People on card
    → Click navigation icon → DaVinci Campaigns (/retailmedia/{id}/campaign)
```

## Form under test

| Field | Type | Required | Notes |
|-------|------|----------|--------|
| Select Account Type | Radio | Yes | **DaVinci Commerce** (vs Jivox IQ) |
| Advertiser Account Name | Text | Yes | Placeholder: "Advertiser Account Name *" |
| Select Retailer | Dropdown | Yes | Retailer organization for the account |
| Link GCM Advertiser Account | Toggle | No | Optional, if shown |
| Submit | Button | — | **Add DaVinci Commerce Account** |
| Cancel | Button | — | **× Cancel** — returns without creating |

## Scenarios summary

| ID | Area | Priority |
|----|------|----------|
| TC-DAV-ACC-001 | Happy path — create DaVinci account | P0 |
| TC-DAV-ACC-002 | Verify account on All Accounts | P0 |
| TC-DAV-ACC-003 | Open DaVinci Commerce from new account | P0 |
| TC-DAV-ACC-004 | Add people to new account | P0 |
| TC-DAV-ACC-005 | Cancel — no account created | P1 |
| TC-DAV-ACC-006 | Validation — empty required fields | P1 |
| TC-DAV-ACC-007 | Validation — missing account name only | P1 |
| TC-DAV-ACC-008 | Validation — missing retailer only | P1 |
| TC-DAV-ACC-009 | Account type switch — Jivox IQ vs DaVinci Commerce | P1 |
| TC-DAV-ACC-010 | Duplicate / invalid account name (if enforced) | P2 |
| TC-DAV-ACC-011 | Non-admin cannot create account | P0 |
| TC-DAV-ACC-012 | Non-admin cannot add people | P1 |
| TC-DAV-ACC-013 | Multiple DaVinci accounts under same retailer | P2 |
| TC-DAV-ACC-014 | Add people — invalid email | P1 |
| TC-DAV-ACC-015 | Add people — duplicate user | P2 |
| TC-DAV-ACC-016 | Help icons on form fields | P3 |

## Detailed test cases

### TC-DAV-ACC-001 — Create DaVinci Commerce account (happy path)

**Objective:** Admin can create a new DaVinci Commerce account with required fields.

**Preconditions:** Logged in as admin; retailer org exists in dropdown.

**Steps:**

1. Navigate to **Accounts → All Accounts** (`/accounts/allaccounts`).
2. Click **Add New Account** (top right).
3. Confirm URL contains `/accounts/newaccount`.
4. Under **Select Account Type\***, select **DaVinci Commerce**.
5. Enter a unique value in **Advertiser Account Name\***.
6. Open **Select Retailer** and choose the target retailer organization.
7. Click **Add DaVinci Commerce Account**.

**Expected results:**

- Success notification is displayed (account created).
- User is redirected or can navigate to All Accounts.
- No error banners on form.

**Tags:** `@sequential` `@login` `@admin` `@critical` `@smoke`

---

### TC-DAV-ACC-002 — New account visible on All Accounts

**Objective:** Created account appears on All Accounts and is searchable.

**Preconditions:** TC-DAV-ACC-001 completed; account name known.

**Steps:**

1. Go to **All Accounts**.
2. Search by **Advertiser Account Name** from TC-DAV-ACC-001.
3. Click search.

**Expected results:**

- Account card displays the correct name.
- Card shows organization/retailer context as per UI.
- **Go to DaVinci Commerce** / navigation icon is present on the card.

**Tags:** `@sequential` `@login` `@admin` `@critical`

---

### TC-DAV-ACC-003 — Navigate to DaVinci Campaigns from new account

**Objective:** User can enter the DaVinci Commerce environment from the new account card.

**Preconditions:** Account from TC-DAV-ACC-001 exists.

**Steps:**

1. On All Accounts, locate the new account card.
2. Click the **highlighted navigation icon** (arrow / Go to DaVinci Commerce).
3. If a new tab opens, switch to it.

**Expected results:**

- URL matches `/retailmedia/{accountId}/campaign`.
- **Campaigns** page loads (title, breadcrumbs e.g. `All Advertisers >> {name} >> Campaign`).
- **Create Campaign** control is visible.

**Tags:** `@sequential` `@login` `@davinci-account` `@critical` `@smoke`

---

### TC-DAV-ACC-004 — Add people to DaVinci Commerce account

**Objective:** Admin can add a user with a role to the new account.

**Preconditions:** Account created; admin user; valid invitee email.

**Steps:**

1. On All Accounts, find the DaVinci account card.
2. Click **Add People** on the card.
3. Enter user **email**.
4. Select **user role** from dropdown.
5. Submit / confirm.

**Expected results:**

- User is added successfully (confirmation message).
- People count on card updates (if shown).
- Added user can access account per role (optional follow-up login test).

**Tags:** `@sequential` `@login` `@admin` `@critical`

---

### TC-DAV-ACC-005 — Cancel account creation

**Objective:** Cancel discards input and does not create an account.

**Steps:**

1. Open **Add New Account**.
2. Select **DaVinci Commerce**, enter name, select retailer.
3. Click **× Cancel**.

**Expected results:**

- Returns to previous page (e.g. All Accounts).
- Account name does **not** appear in search on All Accounts.

**Tags:** `@sequential` `@login` `@admin`

---

### TC-DAV-ACC-006 — Submit with all required fields empty

**Objective:** Form blocks submit when required fields are missing.

**Steps:**

1. Open **Add New Account**.
2. Ensure **DaVinci Commerce** is selected (or leave defaults).
3. Leave **Advertiser Account Name** and **Select Retailer** empty.
4. Click **Add DaVinci Commerce Account**.

**Expected results:**

- Account is not created.
- Inline or banner validation indicates required fields (`*` / error text).
- User remains on `/accounts/newaccount`.

**Tags:** `@sequential` `@login` `@admin` `@negative`

---

### TC-DAV-ACC-007 — Missing Advertiser Account Name only

**Steps:** Select DaVinci Commerce + retailer; leave name empty; submit.

**Expected:** Validation on **Advertiser Account Name**; no account created.

---

### TC-DAV-ACC-008 — Missing Select Retailer only

**Steps:** Select DaVinci Commerce + enter name; leave retailer empty; submit.

**Expected:** Validation on **Select Retailer**; no account created.

---

### TC-DAV-ACC-009 — Account type controls form fields

**Objective:** Switching account type updates form (Jivox IQ vs DaVinci Commerce).

**Steps:**

1. Open Add New Account.
2. Select **Jivox IQ** — note fields (Account Name, Organization, Brand, etc.).
3. Select **DaVinci Commerce** — note fields (Advertiser Account Name, Select Retailer).

**Expected results:**

- **DaVinci Commerce** shows Advertiser Account Name + Select Retailer (not standard IQ brand flow).
- Submit button label is **Add DaVinci Commerce Account** (not generic Add Account only).

**Tags:** `@sequential` `@login` `@admin`

---

### TC-DAV-ACC-010 — Duplicate or invalid account name

**Objective:** System handles duplicate names per product rules.

**Steps:**

1. Create account with name `Duplicate_Test_Account`.
2. Attempt second create with the same **Advertiser Account Name** and same retailer.

**Expected results:**

- Either error message (duplicate not allowed) **or** both accounts created if duplicates allowed — **document actual product behavior** and assert consistently.

**Tags:** `@sequential` `@login` `@admin` `@negative`

---

### TC-DAV-ACC-011 — Non-admin cannot create DaVinci account

**Objective:** Only admin users can access account creation.

**Preconditions:** Logged in as non-admin.

**Steps:**

1. Navigate to Accounts area.
2. Attempt to open **Add New Account** (direct URL `/accounts/newaccount` if needed).

**Expected results:**

- **Add New Account** is hidden/disabled **or** page shows access denied **or** submit fails with authorization error.
- No new account is created.

**Tags:** `@sequential` `@login` `@access-control` `@critical` `@negative`

---

### TC-DAV-ACC-012 — Non-admin cannot add people

**Preconditions:** Non-admin logged in; existing DaVinci account visible.

**Steps:** Attempt **Add People** on account card.

**Expected:** Action unavailable or operation rejected.

**Tags:** `@sequential` `@login` `@access-control` `@negative`

---

### TC-DAV-ACC-013 — Multiple DaVinci accounts under one retailer

**Objective:** Documentation states multiple DaVinci accounts per retailer org are supported.

**Steps:**

1. Create two accounts with different names under the **same** Select Retailer.
2. Search All Accounts for each name.

**Expected:** Both cards visible; distinct account IDs; both open DaVinci Commerce successfully.

**Tags:** `@sequential` `@login` `@admin`

---

### TC-DAV-ACC-014 — Add people with invalid email

**Steps:** Add People → enter invalid email (e.g. `not-an-email`) → submit.

**Expected:** Validation error; user not added.

**Tags:** `@sequential` `@login` `@admin` `@negative`

---

### TC-DAV-ACC-015 — Add duplicate user to account

**Steps:** Add same email twice to one account.

**Expected:** Second add shows error or is idempotent per product rules.

**Tags:** `@sequential` `@login` `@admin` `@negative`

---

### TC-DAV-ACC-016 — Help tooltips on form

**Steps:** Click **?** icons next to Account Type, Advertiser Account Name, Select Retailer (if present).

**Expected:** Help text/tooltip displayed for each field.

**Tags:** `@sequential` `@login` `@admin` `@low`

## Post-creation smoke (documentation references)

These are **not** full test cases here but should be tracked as follow-on suites after account exists:

| Area | Documentation reference | Suggested suite |
|------|---------------------------|-----------------|
| Media channel (min. one before campaigns) | Creating & Syncing Media Channels | `test-plan-media-channel-creation.md` |
| Campaign Approval / Product Feed / Media Channel settings | Advertiser Settings | Settings navigation tests |
| Campaign create | ADSP / campaign docs | Campaign creation test plans |

## Execution strategy

- **Sequential only** for create/add-people flows (`@sequential`)
- **Cleanup:** Use unique account names; delete test accounts in teardown if admin delete is available
- **Browsers:** Chromium (primary); Firefox/WebKit for regression if required by project

## Tags

| Tag | Usage |
|-----|--------|
| `@sequential` | All scenarios |
| `@login` | All scenarios |
| `@admin` | Create / add people |
| `@access-control` | TC-DAV-ACC-011, 012 |
| `@critical` / `@smoke` | 001–004, 011 |
| `@negative` | Validation and permission tests |
| `@davinci-account` | Navigation to campaigns |
| `@cmcm-accounts` | If run from Commerce Media Campaign Manager context |

## Suggested automation artifacts

```
tests/features/accounts/
  creating-davinci-account.feature

tests/step-definitions/accounts/
  creating-davinci-account.steps.ts

pages/accounts/
  AddNewAccountPage.ts          # extend for DaVinci Commerce flow
  AllAccountsPage.ts            # search + Add People + navigate icon
```

## How to run (when automated)

```bash
cd Playwright-Automation
npm run test:cucumber -- tests/features/accounts/creating-davinci-account.feature
```

## Traceability

| Doc section | Test case IDs |
|-------------|----------------|
| Prerequisites (admin) | 011 |
| Step 1 — Add New Account | 001, 005 |
| Step 2 — Select DaVinci Commerce | 001, 009 |
| Step 3 — Advertiser Account Name | 001, 006, 007 |
| Step 4 — Select Retailer | 001, 008 |
| Step 5 — Add DaVinci Commerce Account | 001, 002 |
| Adding people | 004, 012, 014, 015 |
| Multiple accounts per retailer | 013 |
| Navigate to DaVinci Commerce | 003 |

**Last updated:** 2026-05-19
