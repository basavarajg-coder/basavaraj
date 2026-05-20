# Test plan: Commerce Media Campaign Manager — advertisers hub

## Scope

**In scope:** Load `/retailmedia/advertisers`, search by account name, open an advertiser card and land on Retail Media campaigns (`/retailmedia/{id}/campaign`).  
**Out of scope (this iteration):** Carousel arrows, section headers (“Recently Accessed”, brand groups), permissions, empty-state assertions (no stable `data-testid` captured).

## Preconditions

- Cucumber auth: Background login + open product “Commerce Media Campaign Manager”.
- Environment lists at least one advertiser whose `data-testid` matches `advertiser-name-<accountKey>` used in Examples.

## Locators

All UI selection uses `data-testid` (see `platform-knowledge/davinci-commerce-products/commerce-media-campaign-manager/accounts/all-accounts.md`).

## Scenarios

1. **Hub loads** — Header `advertisers-page-header` visible.
2. **Search** — Submit search; card `advertiser-name-<accountKey>` visible.
3. **Open account** — Click same card; URL matches Retail Media campaigns pattern.

## Artifacts

- Feature: `tests/commerce-media-campaign-manager/features/managing-accounts/manage-accounts.feature`
- Steps: `tests/commerce-media-campaign-manager/step-definitions/managing-accounts/manage-accounts.steps.ts`
- Actions: `tests/commerce-media-campaign-manager/actions/managing-accounts/manage-accounts.actions.ts`

## How to run

```bash
npm run test:cucumber -- tests/commerce-media-campaign-manager/features/managing-accounts/manage-accounts.feature
```

Headed (per project convention):

```bash
HEADED=true npm run test:cucumber -- tests/commerce-media-campaign-manager/features/managing-accounts/manage-accounts.feature
```
