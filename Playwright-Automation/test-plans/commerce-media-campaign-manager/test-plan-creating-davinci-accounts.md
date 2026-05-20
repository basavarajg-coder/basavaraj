# Test Plan: Creating DaVinci Commerce Accounts

**Source documentation:** [Creating DaVinci Accounts](https://docs.davincicommerce.ai/commerce-media-campaign-manager/Creating-DaVinci-Accounts)  
**Platform knowledge:** `platform-knowledge/davinci-commerce-products/commerce-content-studio/accounts/add-new-account.md`  
**User roles reference:** [User Roles](https://docs.davincicommerce.ai/commerce-media-campaign-manager/user-roles)

## Test Type

**UI Tests** — Commerce Content Studio (account creation) and Commerce Media Campaign Manager (post-creation hub)

## Feature Name

**Creating DaVinci Commerce Accounts** (documentation: **Campaign Manager** accounts)

## Overview

Per [Creating DaVinci Accounts](https://docs.davincicommerce.ai/commerce-media-campaign-manager/Creating-DaVinci-Accounts), an **admin** can create multiple **Campaign Manager** accounts within a retailer organisation, then **add people** to each account with assigned roles. Campaign Manager accounts are the advertiser execution layer used for retail media campaigns.

**Documentation terminology vs UI labels**

| Documentation | Typical UI label | Notes |
|---------------|------------------|--------|
| Campaign Manager | Campaign Manager / DaVinci Commerce | Account type radio on Add New Account form |
| Add Campaign Manager Account | Add DaVinci Commerce Account / Add Campaign Manager Account | Primary submit button for this type |
| Retailer Organisation | Select Retailer | Searchable dropdown |

**In scope**

- Admin login and navigation to Add New Account
- Create Campaign Manager account (Steps 1–5 from documentation)
- Verify new account in **Commerce Media Campaign Manager** advertisers hub
- Open campaigns from the new account card
- Add people to a Campaign Manager account (admin only)
- Form validation, cancel, and access-control negatives

**Out of scope** (covered by other test plans)

- Media channel creation — `test-plans/davinci-accounts/test-plan-media-channel-creation.md`
- Campaign creation — `test-plans/davinci-accounts/test-plan-campaign-creation-*.md`
- CMCM hub search mechanics — `test-plan-managing-accounts.md`
- Full user-role permission matrix — [User Roles](https://docs.davincicommerce.ai/commerce-media-campaign-manager/user-roles) (referenced for add-people scenarios)

## Preconditions / Test Data

### Roles and access

| Role | Requirement |
|------|-------------|
| Admin | Required for create account and add people |
| Non-admin | Negative tests for create and add people |

### Environment

- **Environment:** QA3 / QA4 (or `TEST_ENV` from framework config)
- **Base URL:** `config/environments/<env>.ts`
- **Admin credentials:** `credentials.username` / `credentials.password`
- **Non-admin credentials:** User without account-admin rights
- **Retailer organisation:** Known org visible in **Select Retailer** (e.g. `DaVinciAutomation` from env config)

### Test data

| Data item | Notes |
|-----------|--------|
| Advertiser account name | Unique per run, e.g. `AutoDaVinci<timestamp>` |
| User email (add people) | Valid org user not already on account |
| User role | From org dropdown per User Roles doc |

### Session management

- Server-side sessions — avoid parallel logins for same user
- Tags: `@sequential`, `@login`
- Run create/add-people flows **sequentially**

## Application flow (from documentation)

### A. Creating a New Campaign Manager Account

```
Step 1: Admin login → All Accounts → Add New Account (top right)
Step 2: Select Account Type → Campaign Manager
Step 3: Enter Advertiser Account Name
Step 4: Select Retailer Organisation (Select Retailer)
Step 5: Click Add Campaign Manager Account
    → Success
    → Account visible in Commerce Media Campaign Manager (/retailmedia/advertisers)
```

### B. Adding People to a Campaign Manager Account

```
After account exists (All Accounts or CMCM hub):
    → Click Add People icon on account card
    → Enter user email address(es)
    → Select user role from dropdown
    → Confirm / submit
    → Only admin can perform this action
```

### C. Open DaVinci Commerce (campaigns)

```
CMCM advertisers hub → search account → click advertiser card
    → URL: /retailmedia/{id}/campaign
    → Campaigns shell loads (Create Campaign, breadcrumbs, search)
```

## Form under test (Campaign Manager type)

| Field | Type | Required | Documentation step |
|-------|------|----------|-------------------|
| Select Account Type | Radio | Yes | Step 2 — **Campaign Manager** |
| Advertiser Account Name | Text | Yes | Step 3 |
| Select Retailer | Dropdown / search | Yes | Step 4 — retailer organisation |
| Link GCM Advertiser Account | Toggle | No | Optional if shown |
| Submit | Button | — | Step 5 — **Add Campaign Manager Account** |
| Cancel | Button | — | Discards without creating |

**Where the account appears after save**

| Account type | Listing location |
|--------------|------------------|
| Content Studio | Commerce Content Studio → All Accounts |
| **Campaign Manager** | **Commerce Media Campaign Manager** → advertisers hub (`/retailmedia/advertisers`) — **not** Content Studio All Accounts |

## Scenarios summary

| ID | Area | Priority | Doc section |
|----|------|----------|-------------|
| TC-DAV-ACC-001 | Happy path — create Campaign Manager account | P0 | Steps 1–5 |
| TC-DAV-ACC-002 | Verify account in CMCM advertisers hub | P0 | Post Step 5 |
| TC-DAV-ACC-003 | Open campaigns from new account | P0 | Navigation |
| TC-DAV-ACC-004 | Add people to new account | P0 | Adding People |
| TC-DAV-ACC-005 | Cancel — no account created | P1 | — |
| TC-DAV-ACC-006 | Validation — all required fields empty | P1 | Steps 3–4 |
| TC-DAV-ACC-007 | Validation — missing account name | P1 | Step 3 |
| TC-DAV-ACC-008 | Validation — missing retailer | P1 | Step 4 |
| TC-DAV-ACC-009 | Account type switch (Content Studio vs Campaign Manager) | P1 | Step 2 |
| TC-DAV-ACC-010 | Duplicate account name (document behaviour) | P2 | Multiple accounts |
| TC-DAV-ACC-011 | Non-admin cannot create account | P0 | Admin only |
| TC-DAV-ACC-012 | Non-admin cannot add people | P1 | Admin only |
| TC-DAV-ACC-013 | Multiple accounts under same retailer | P2 | Doc: multiple accounts |
| TC-DAV-ACC-014 | Add people — invalid email | P1 | Adding People |
| TC-DAV-ACC-015 | Add people — duplicate user | P2 | Adding People |
| TC-DAV-ACC-016 | Help icons on form fields | P3 | — |

## Detailed test cases

### TC-DAV-ACC-001 — Create Campaign Manager account (happy path)

**Objective:** Admin completes documentation Steps 1–5 and creates a new Campaign Manager account.

**Preconditions:** Logged in as admin; retailer organisation exists in **Select Retailer**.

**Steps:**

1. **(Doc Step 1)** Log in as admin. Navigate to **All Accounts** (`/accounts/allaccounts`). Click **Add New Account** (top right).
2. Confirm URL contains `/accounts/newaccount` (or equivalent add-account route).
3. **(Doc Step 2)** Under **Select Account Type**, select **Campaign Manager**.
4. **(Doc Step 3)** Enter a unique **Advertiser Account Name**.
5. **(Doc Step 4)** Select the target **Retailer Organisation** in **Select Retailer**.
6. **(Doc Step 5)** Click **Add Campaign Manager Account** (or **Add DaVinci Commerce Account** per build).

**Expected results:**

- Success message for account creation is displayed.
- No error banners remain on the form.
- Account can be located in CMCM (TC-DAV-ACC-002).

**Tags:** `@sequential` `@login` `@admin` `@critical` `@smoke` `@regression`

---

### TC-DAV-ACC-002 — New account visible in Commerce Media Campaign Manager

**Objective:** Created Campaign Manager account appears in CMCM, not only Content Studio.

**Preconditions:** TC-DAV-ACC-001 completed; account name known.

**Steps:**

1. From home, open product **Commerce Media Campaign Manager**.
2. Navigate to advertisers hub (`/retailmedia/advertisers`).
3. Search by advertiser account name from TC-DAV-ACC-001.
4. Submit search.

**Expected results:**

- Advertiser card is visible (`advertiser-name-<accountKey>` or display name).
- Card shows correct advertiser name.

**Tags:** `@sequential` `@login` `@admin` `@critical`

---

### TC-DAV-ACC-003 — Navigate to Retail Media campaigns from new account

**Objective:** User opens DaVinci Commerce / campaigns from the new advertiser card.

**Preconditions:** Account from TC-DAV-ACC-001 exists in CMCM.

**Steps:**

1. On CMCM advertisers hub, search and locate the new account.
2. Click the advertiser card / navigation control.

**Expected results:**

- URL matches `/retailmedia/{accountId}/campaign` (or equivalent).
- Campaigns page shell loads (e.g. Create Campaign, breadcrumb, search campaigns).

**Tags:** `@sequential` `@login` `@davinci-account` `@critical` `@smoke`

---

### TC-DAV-ACC-004 — Add people to Campaign Manager account

**Objective:** Admin adds a user with a role per documentation **Adding People** section.

**Preconditions:** Account created; admin user; valid invitee email and role.

**Steps:**

1. Locate the Campaign Manager account card (All Accounts or CMCM hub per UI).
2. Click **Add People** on the card.
3. Enter user **email address**.
4. Select **user role** from dropdown ([User Roles](https://docs.davincicommerce.ai/commerce-media-campaign-manager/user-roles)).
5. Submit / confirm invitation.

**Expected results:**

- Success confirmation for adding people.
- People count on card updates if shown.
- (Optional) Invited user can access account per assigned role.

**Tags:** `@sequential` `@login` `@admin` `@critical`

---

### TC-DAV-ACC-005 — Cancel account creation

**Objective:** Cancel discards input; no account is created.

**Steps:**

1. Open **Add New Account**.
2. Select **Campaign Manager**, enter name, select retailer.
3. Click **Cancel**.

**Expected results:**

- User returns to prior page (e.g. All Accounts).
- Account name does **not** appear in CMCM search.

**Tags:** `@sequential` `@login` `@admin` `@regression`

---

### TC-DAV-ACC-006 — Submit with all required fields empty

**Steps:**

1. Open **Add New Account**.
2. Select **Campaign Manager**.
3. Leave **Advertiser Account Name** and **Select Retailer** empty.
4. Click submit.

**Expected results:**

- Account is not created.
- Required-field validation is shown.
- User remains on add-account page.

**Tags:** `@sequential` `@login` `@admin` `@negative`

---

### TC-DAV-ACC-007 — Missing Advertiser Account Name only

**Steps:** Select Campaign Manager + retailer; leave name empty; submit.

**Expected:** Validation on account name; no account created.

---

### TC-DAV-ACC-008 — Missing Select Retailer only

**Steps:** Select Campaign Manager + enter name; leave retailer empty; submit.

**Expected:** Validation on retailer; no account created.

---

### TC-DAV-ACC-009 — Account type controls form fields

**Objective:** Step 2 — switching account type shows correct fields.

**Steps:**

1. Open Add New Account.
2. Select **Content Studio** — note fields (account name, organization, brand, etc.).
3. Select **Campaign Manager** — note **Advertiser Account Name** and **Select Retailer**.

**Expected results:**

- Campaign Manager branch hides Content Studio–only fields.
- Submit label matches Campaign Manager branch.

**Tags:** `@sequential` `@login` `@admin`

---

### TC-DAV-ACC-010 — Duplicate or invalid account name

**Objective:** Document allows multiple accounts per retailer; duplicate **names** behaviour must match product rules.

**Steps:**

1. Create account `Duplicate_Test_Account`.
2. Attempt second create with same name and same retailer.

**Expected:** Document and assert actual behaviour (error vs duplicate allowed).

**Tags:** `@sequential` `@login` `@admin` `@negative`

---

### TC-DAV-ACC-011 — Non-admin cannot create Campaign Manager account

**Preconditions:** Logged in as non-admin.

**Steps:**

1. Navigate to Accounts.
2. Attempt **Add New Account** (UI or direct URL).

**Expected results:**

- Control hidden/disabled **or** access denied **or** submit rejected.
- No new account in CMCM.

**Tags:** `@sequential` `@login` `@access-control` `@critical` `@negative`

---

### TC-DAV-ACC-012 — Non-admin cannot add people

**Preconditions:** Non-admin logged in; existing account visible.

**Steps:** Attempt **Add People** on account card.

**Expected:** Action unavailable or operation rejected (documentation: admin only).

**Tags:** `@sequential` `@login` `@access-control` `@negative`

---

### TC-DAV-ACC-013 — Multiple Campaign Manager accounts under one retailer

**Objective:** Documentation supports multiple Campaign Manager accounts within one retailer organisation.

**Steps:**

1. Create two accounts with different names under the **same** retailer.
2. Search CMCM for each name.

**Expected:** Both advertiser cards visible; each opens campaigns successfully.

**Tags:** `@sequential` `@login` `@admin`

---

### TC-DAV-ACC-014 — Add people with invalid email

**Steps:** Add People → enter invalid email → submit.

**Expected:** Validation error; user not added.

**Tags:** `@sequential` `@login` `@admin` `@negative`

---

### TC-DAV-ACC-015 — Add duplicate user to account

**Steps:** Add same email twice to one account.

**Expected:** Second add errors or is idempotent per product rules.

**Tags:** `@sequential` `@login` `@admin` `@negative`

---

### TC-DAV-ACC-016 — Help tooltips on form

**Steps:** Activate **?** help next to account type, advertiser name, retailer (if present).

**Expected:** Help text/tooltip displayed.

**Tags:** `@sequential` `@login` `@admin` `@low`

## Post-creation smoke (follow-on suites)

| Area | Reference | Suggested suite |
|------|-----------|-----------------|
| Media channel (required before campaigns) | CMCM media channels | `test-plan-media-channel-creation.md` |
| Campaign create | Campaign docs | `test-plan-campaign-creation-*.md` |
| Advertiser settings | Product feed / approval | Settings navigation tests |

## Execution strategy

- **Sequential** for create and add-people (`@sequential`)
- **Cleanup:** Unique account names per run; delete test accounts in teardown if supported
- **Browsers:** Chromium primary; Firefox/WebKit per project policy
- **Headed:** `HEADED=true` for local debugging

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
| `@cmcm-accounts` | CMCM context |

## Automation artifacts

| Artifact | Path |
|----------|------|
| Feature | `tests/commerce-media-campaign-manager/features/Accounts/creating-davinci-account.feature` |
| Step definitions | `tests/commerce-media-campaign-manager/step-definitions/Accounts/creating-davinci-account.steps.ts` |
| Actions | `tests/commerce-media-campaign-manager/actions/Accounts/creating-davinci-account.actions.ts` |
| Page objects | `pages/accounts/AddNewAccountPage.ts`, `pages/davinci-accounts/AllAccountsPage.ts` |
| Formal test cases (16 TCs) | [test-cases-creating-davinci-accounts.md](./test-cases-creating-davinci-accounts.md) |

## How to run

```bash
cd Playwright-Automation
npm run test:cucumber -- tests/commerce-media-campaign-manager/features/Accounts/creating-davinci-account.feature
```

Headed:

```bash
HEADED=true npm run test:cucumber -- tests/commerce-media-campaign-manager/features/Accounts/creating-davinci-account.feature
```

## Traceability to documentation

| [Creating DaVinci Accounts](https://docs.davincicommerce.ai/commerce-media-campaign-manager/Creating-DaVinci-Accounts) section | Test case IDs |
|--------------------------------------------------------------------------------------------------------------------------------|---------------|
| Prerequisites — admin login | 001, 011 |
| Step 1 — Add New Account | 001, 005 |
| Step 2 — Select Campaign Manager | 001, 009 |
| Step 3 — Advertiser Account Name | 001, 006, 007 |
| Step 4 — Select Retailer Organisation | 001, 008 |
| Step 5 — Add Campaign Manager Account | 001, 002 |
| Multiple accounts per retailer | 013 |
| Adding People — Add People icon, email, role | 004, 012, 014, 015 |
| Adding People — admin only | 011, 012 |
| Open campaigns / DaVinci Commerce | 003 |

**Last updated:** 2026-05-20
