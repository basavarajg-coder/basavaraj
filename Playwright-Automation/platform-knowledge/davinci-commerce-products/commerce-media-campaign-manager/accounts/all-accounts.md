# Accounts: Commerce Media Campaign Manager (advertisers hub)

## Overview

**Route:** `/retailmedia/advertisers`  
**Purpose:** Search advertisers by account name and open an account to work in Retail Media (campaigns, etc.).  
**Shared login:** `platform-knowledge/davinci-commerce-products/login.md`  
**Product README:** `../README.md`

## Key UI (from DOM)

| Element | `data-testid` |
|--------|----------------|
| Page title / header | `advertisers-page-header` |
| Search input | `advertiser-search-input` |
| Search submit | `advertiser-search-button` |
| Clear search | `advertiser-search-clear-button` |
| Advertiser card (clickable) | `advertiser-name-{accountKey}` |

`{accountKey}` is the application-specific key for that advertiser (matches the card’s advertiser identity string, e.g. `shashank_test_advertiser`). Campaign count nodes use `{accountKey}-campaigns-count-{index}`.

## Test coverage (automation)

| Area | Feature / scenario |
|------|-------------------|
| Hub load | Header visible |
| Search | Fill + submit; card visible for `advertiser-name-<key>` |
| Navigation | Card click → URL matches `/retailmedia/<id>/campaign` |

**Feature file:** `tests/commerce-media-campaign-manager/features/managing-accounts/manage-accounts.feature`  
**POM:** `pages/davinci-accounts/AllAccountsPage.ts` (`DavinciCmcmAdvertisersPage`)

## Test data

- **Examples** in the feature use `searchTerm` and `accountKey` that must exist in the target environment.
- Update the `Examples` table if your tenant uses different advertiser keys.

## Retail Media campaigns listing (`/retailmedia/{id}/campaign`)

Stable `data-testid` values from the campaign list shell include: `create-campaign`, `breadcrumb-item-Campaign`, `search-campaigns`. Assertions use these (the visible title **Campaigns** is not always `role="heading"`).

An **unsaved changes** confirmation may appear when reopening this route; automation dismisses it via `DavinciCommonPage.dismissUnsavedChangesDialogIfPresent()`.

## Limitations

- List is virtualized; tests scroll the target card into view before interaction.
- The same advertiser can appear more than once (e.g. multiple sections); `data-testid` values repeat — automation uses the **first** matching `advertiser-name-{key}`.
- Empty / no-results UI was not captured in reference DOM; negative search scenarios are not automated here.

## Auth / target URL (automation)

Scenarios use tag **`@cmcm-accounts`** so restored sessions navigate to **`/retailmedia/advertisers`**. Do not rely on tag **`@accounts`** alone for this product — it is reserved for Content Studio **`/accounts/allaccounts`** (`src/utils/target-url.ts`).

**`@davinci-account`** restores to **`/retailmedia/{id}/campaign`**, not the advertisers hub. Steps that use **`When I search CMCM accounts…`** call **`ensureOnAdvertisersHub()`** first so the hub (and `advertiser-search-input`) is always loaded before search.

Last updated: 2026-04-20
