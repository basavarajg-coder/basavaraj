# Commerce Media Campaign Manager

Product knowledge for **Commerce Media Campaign Manager** (Retail Media **advertisers** / accounts hub). Entry is **not** always via **`/home`** — first route depends on access (see below).

**Authentication:** Shared sign-in → `platform-knowledge/davinci-commerce-products/login.md`.

## First screen after login (by access)

Paths only — use `getEnvConfig()`; do not hard-code hosts. **Confirm per credential** in your env.

| Access | First URL after sign-in | How you reach the CMCM accounts UI |
|--------|-------------------------|-------------------------------------|
| **Retail-admin** (user is treated as retail / RMN admin for this product; not routed via the module chooser) | **`/retailmedia/advertisers`** | **Direct** — **Accounts: Commerce Media Campaign Manager** (same hub as below). |
| **Admin** (DaVinci **module chooser** user; no direct retail-admin landing) | **`/home`** | **Commerce Media Campaign Manager** card → **Get Started** → accounts hub (typically **`/retailmedia/advertisers`**). |
| **Admin and retail-admin** | **`/home`** (three-card portal) | Same as **Admin** row: pick the product card, then **Get Started**. |

**Summary:** **Retail-admin–only** behavior → skip **`/home`**, land on **`/retailmedia/advertisers`**. **Admin** or **admin + retail-admin** → land on **`/home`** first, then select this product.

## Accounts hub UI (`/retailmedia/advertisers`)

- **Page title:** **Accounts: Commerce Media Campaign Manager**
- **Top bar:** **Help**, **user profile** (name / menu)
- **Left rail:** Vertical icons (e.g. dashboard grid active on this view; other entries for people / lists — align selectors with current DOM)
- **Search:** **Search by Account Name** + search control
- **Recently Accessed:** Large cards — account name, **N Campaigns**, advertiser line, **Created on …**
- **All:** Compact account cards (name + campaign count); horizontal scroll when needed

## Accounts created as “Campaign Manager”

On **Add New Account** (`/accounts/newaccount`), when **Campaign Manager** is selected and the account is saved, that account is **not** listed on the **Commerce Content Studio** **All Accounts** page (`/accounts/allaccounts` in the Content Studio shell).

Those accounts are shown in **this product’s** account listing and workflows instead. **UI, routes, and how accounts are listed** will be documented here in follow-up files (e.g. `accounts/` or `overview.md`).

**Related:** `platform-knowledge/davinci-commerce-products/commerce-content-studio/accounts/add-new-account.md` (account type and where each type lands).

Last updated: 2026-04-18 (post-login routing + accounts hub UI)
