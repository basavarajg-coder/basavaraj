# File Structure Rules

## Overview

This file defines the exact folder and file structure conventions for the Playwright + Cucumber BDD framework.

## Feature Files (Cucumber BDD)

- **Location:** `tests/features/<feature>/<scenario>.feature` (organized by feature/module)
- **Naming:** lowercase with hyphens (e.g., `login.feature`, `invalid-credentials.feature`)
- **Format:** Gherkin syntax
- **Folder structure:**
  - `tests/features/login/` - Login feature files (login.feature)
  - `tests/features/accounts/` - Account management feature files
  - **HTML / UYOA ads (CCS):** `tests/commerce-content-studio/features/ads/*.feature` (not under `tests/features/ads/`)
  - `tests/features/people/` - People management feature files
  - `tests/features/assets/` - Asset source feature files
  - `tests/features/template-account/` - Template account feature files
  - **`tests/commerce-content-studio/features/`** - **Commerce Content Studio** (DaVinci): `asset-sources/`, `managing-accounts/`, `ads/*.feature` (not under `tests/features/` for those areas)

## Step Definitions (Cucumber BDD)

- **Location:** `tests/step-definitions/<feature>/<scenario>.steps.ts` (organized by feature/module)
- **Naming:** lowercase with hyphens, `.steps.ts` suffix (e.g., `login.steps.ts`)
- **Common steps:** `tests/step-definitions/common/<category>.steps.ts`
- **Folder structure:**
  - `tests/step-definitions/login/` - Login step definitions (login.steps.ts)
  - `tests/step-definitions/accounts/` - Account management step definitions
  - `tests/step-definitions/people/` - People management step definitions
  - `tests/step-definitions/assets/` - Asset source step definitions
  - `tests/step-definitions/template-account/` - Template account step definitions
  - **`tests/commerce-content-studio/step-definitions/`** - CCS steps: `asset-sources/add-asset-source.steps.ts`, `managing-accounts/manage-accounts.steps.ts`, `ads/html-ad-creation.steps.ts`
  - `tests/step-definitions/common/` - Common reusable step definitions (navigation.steps.ts, assertions.steps.ts, Davinci-common-functions.steps.ts)

## Action Files (Cucumber BDD)

- **Location:** `tests/actions/<feature>/<scenario>.actions.ts` (organized by feature/module)
- **Naming:** lowercase with hyphens, `.actions.ts` suffix (e.g., `login.actions.ts`)
- **Common actions:** `tests/actions/common/<category>.actions.ts`
- **Folder structure:**
  - `tests/actions/login/` - Login action files (login.actions.ts)
  - **`tests/commerce-content-studio/actions/managing-accounts/`** - CCS account actions (`manage-accounts.actions.ts`, `all-accounts.actions.ts`)
  - **`tests/commerce-content-studio/actions/asset-sources/`** - CCS asset source actions (`add-asset-source.actions.ts`)
  - **`tests/commerce-content-studio/actions/ads/`** - CCS HTML ad flows (`html-ad-creation.actions.ts`)
  - `tests/actions/people/` - People management action files
  - `tests/actions/template-account/` - Template account action files
  - `tests/actions/davinci-accounts/` - Davinci campaign action files (davinci-common-functions.actions.ts, create-Nonint-HybridCampain.actions.ts, etc.)
  - `tests/actions/common/` - Common reusable action files

## Page Objects

- **Location:** `pages/<feature>/<Feature>Page.ts` (organized by feature/module)
- **Naming:** PascalCase with "Page" suffix (e.g., `LoginPage.ts`, `DashboardPage.ts`)
- **MUST extend BasePage:** `export class LoginPage extends BasePage`
- **Import path:** `import { BasePage } from '../../src/framework/base-page'` (from subdirectories)
- **Folder structure:**
  - `pages/auth/` - Authentication pages (LoginPage.ts)
  - `pages/dashboard/` - Dashboard pages (DashboardPage.ts)
  - `pages/accounts/` - Account management pages (AllAccountsPage.ts, AddNewAccountPage.ts, AccountCardPage.ts)
  - `pages/ads/` - Ad management pages (AdsPage.ts, CreateAdPage.ts, CreateHTMLAdPage.ts)
  - `pages/people/` - People management pages (PeoplePage.ts)
  - `pages/assets/` - Asset source management pages (AddAssetSourcePage.ts, ManageAssetSourcePage.ts)
  - `pages/davinci-accounts/` - Davinci campaign pages (DavinciCampaignsPage.ts, DavinciCommonFunctionsPage.ts)

## Test Plans

- **Location:** `test-plans/<feature>/test-plan-<scenario>.md` (organized by feature/module)
- **Naming:** `test-plan-<scenario>.md` (e.g., `test-plan-login-logout.md`)
- **MUST create** `test-plans/<feature>/` folder if it doesn't exist (MUST)
- **Folder structure:**
  - `test-plans/login/` - Login and logout test plans (test-plan-login-logout.md)
  - `test-plans/accounts/` - Account management test plans (test-plan-managing-accounts.md)
  - `test-plans/ads/` - Ad creation test plans (test-plan-creating-ads.md, test-plan-html-ad-creation-dynamic-assets.md)
  - `test-plans/people/` - People management test plans (test-plan-people-section.md)
  - `test-plans/assets/` - Asset source test plans (test-plan-asset-source-\*.md)
  - `test-plans/template-account/` - Template account test plans

## Knowledge System

- **Selectors:** `knowledge/selectors/<feature>-selectors.json`
- **Rules:** `knowledge/rules/<pattern-name>.json`
- **Templates:** `knowledge/templates/<template-name>.json`
- **Manifest:** `knowledge/manifest.json`

## Platform Knowledge

- **Features:** `platform-knowledge/features/<feature>.md`
- **DaVinci Commerce products:** `platform-knowledge/davinci-commerce-products/<product>/...` — **shared login & post-authentication entry** for all products in this tree: `platform-knowledge/davinci-commerce-products/login.md`
- **Creative Master concepts (Commerce Content Studio):** `platform-knowledge/davinci-commerce-products/commerce-content-studio/template-account/creative-masters/creative-master-and-assets.md` (IQ: parallel path under `iq-account/creative-masters/`)
- **Workflows:** `platform-knowledge/workflows/<workflow>.md`
- **Technical:** `platform-knowledge/technical/<topic>.md`
- **UI Patterns:** `platform-knowledge/ui-patterns/<pattern>.md`
- **User roles (canonical):** `platform-knowledge/davinci-commerce-products/commerce-content-studio/people/user-roles-and-permissions.md` · optional extras: `platform-knowledge/user-roles/<topic>.md`
- **Environments:** `platform-knowledge/environments/<env>.md`
- **Known Issues:** `platform-knowledge/known-issues/<issue>.md`
- **Manifest:** `platform-knowledge/manifest.json`

## Framework Files

- **Location:** `src/framework/`
- **Files:** `base-page.ts`, `error-handler.ts`, `artifact-generator.ts`, etc.

## Fixtures

- **Location:** `Fixtures/` (note: capital F)
- **Main fixture:** `Fixtures/test-base.ts`

## Discovery Scripts (Temporary - Can Be Deleted)

- **Location:** `tests/discovery/<feature>/discover-<purpose>.spec.ts` (organized by feature/module)
- **Naming:** `discover-<purpose>.spec.ts` (e.g., `discover-failed-elements.spec.ts`, `discover-locators.spec.ts`)
- **Purpose:** Temporary scripts for discovering locators during Planner, Generator, or Healer phases
- **CAN BE DELETED:** After discovery is complete and locators are saved to knowledge system (MUST DELETE)
- **Folder structure:**
  - `tests/discovery/login/` - Login discovery scripts
  - `tests/discovery/accounts/` - Account management discovery scripts
  - `tests/discovery/ads/` - Ad creation discovery scripts
  - `tests/discovery/people/` - People management discovery scripts
  - `tests/discovery/assets/` - Asset source discovery scripts
  - `tests/discovery/template-account/` - Template account discovery scripts

## Test Artifacts

- **Location:** `test-artifacts/` (auto-generated, gitignored)
- **Temp files:** `test-artifacts/planner-observations-<feature>-<timestamp>.json`
- **Discovered locators:** `test-artifacts/discovered-locators-<feature>-<timestamp>.json`

## Environment Configs

- **Location:** `config/environments/<env>.ts`
- **Naming:** lowercase (e.g., `qa1.ts`, `qa2.ts`, `qa3.ts`)

## Import Paths

### From Step Definitions

- Page Objects: `import { LoginPage } from '../../../pages/auth/LoginPage'` (use feature folder)
- Actions: `import { LoginActions } from '../../actions/login/login.actions'`
- Environment: `import qa3Env from '../../../config/environments/qa3'`

### From Action Files

- Page Objects: `import { LoginPage } from '../../../pages/auth/LoginPage'` (use feature folder)
- Environment: `import qa3Env from '../../../config/environments/qa3'`

### From Page Objects

- BasePage: `import { BasePage } from '../src/framework/base-page'`

## File Size Management

- **Maximum file size:** 100KB per file
- **If file exceeds 80KB:** Create new file with incremental naming
- **Example:** `login-feature.md` → `login-feature-v2.md`

## Folder Creation

- **MUST create folders** if they don't exist (MUST)
- **MUST follow exact structure** defined above (MUST)
