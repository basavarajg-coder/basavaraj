# Test Plan: Upload Your Own Assets (UYOA) Display Template

**Feature:** UYOA Display Template – DaVinci Commerce AI  
**Reference:** [Jivox Documentation – Upload Your Own Assets (UYOA) Display Template](https://docs.jivox.com/davinci-commerce-ai/upload-your-own-assets--uyoa--display-template)  
**Environment:** QA3 (configurable via `TEST_ENV`)  
**Priority:** P0 (Critical for UYOA workflow)  
**Test Type:** End-to-End, UI, Smoke  
**Created:** 2026-03-06  
**Status:** Draft  

---

## 1. Feature Overview

### 1.1 Description

This test plan covers the **Upload Your Own Assets (UYOA) Display Template** workflow in DaVinci Commerce AI. UYOA allows users to upload their own creative assets and use them in display templates for campaigns, without feed-based asset sourcing.

**Workflow (3 steps):**

1. **Creative Master Upload & Resizer** – Upload design file, generate creative masters in required ad dimensions, publish.
2. **Ad Creation Workflow** – Create ads in Dynamic Canvas Studio using uploaded creative masters; system auto-parses assets; map assets to source columns.
3. **Template Creation Workflow** – Create DaVinci Commerce template using the ad; Product Asset Source is auto-generated (no manual feed upload).

### 1.2 User Story

```gherkin
As a template account user
I want to create display templates using my own uploaded assets (UYOA)
So that I can run campaigns with custom creatives without product/offer feeds
```

### 1.3 Business Value

- Enables advertisers to use their own creative masters (PSD/HTML5/Figma).
- No manual product or offer feed upload for UYOA (Product Asset Source auto-generated).
- Clear separation from RPF/Hybrid: **Creative Asset Source must be OFF** for UYOA.
- End-to-end path: Creative Master → Ad → DaVinci Commerce Template.

---

## 2. Documentation References

| Document | Purpose |
|----------|---------|
| [UYOA Display Template – Jivox Docs](https://docs.jivox.com/davinci-commerce-ai/upload-your-own-assets--uyoa--display-template) | Official product documentation |
| `platform-knowledge/workflows/uyoa-display-template-workflow.md` | Internal workflow (steps, differences vs RPF/Hybrid) |
| `platform-knowledge/ui-patterns/uyoa-banner-ad-creation-ui.md` | UI patterns, modals, selectors, test considerations |
| `platform-knowledge/features/creating-ads-in-template-account.md` | Ad creation context and UYOA notes |

---

## 3. Test Scope

### 3.1 In Scope

- **Step 1 – Creative Master**
  - Navigate to Ads → Creative Design Studio.
  - Upload from local (PSD/HTML5) or import from Figma.
  - Generate Creative Master; select ad dimensions; edit assets/layers; publish.
- **Step 2 – Ad Creation (UYOA)**
  - Navigate to Ads → Create New Ad; handle draft modal if present.
  - Select Banner; choose **Dynamic Canvas Studio** (not Creative Design Studio).
  - Select Creative Master modal: **Upload from Local**; **Enable Creative Asset Source OFF**.
  - Upload master ZIP; optional handling of 400KB file size warning.
  - Verify auto-parsing of assets (product image, name, color, CTA, logos, etc.).
  - Ad configuration page: Assets carousel, Create New Asset Source table.
  - Map Assets with Asset Source Columns modal (Connect/Map icon); verify/save mappings.
  - Table actions (Add Column, Edit Column Names, Clone Row, Delete Row(s), etc.).
  - Create ad variants for different ad sizes; consistent asset mapping.
- **Step 3 – Template Creation**
  - Navigate to Templates → Create DaVinci Commerce Template.
  - Select ad created in Step 2; verify auto-generated Product Asset Source; select Product Selection Method; fill template details and save.
- **Critical checks**
  - **Creative Asset Source** toggle is **OFF** for UYOA.
  - Asset names auto-generated from master; auto-mapping message present.
  - No manual feed upload for UYOA.

### 3.2 Out of Scope

- Creative Master Resizer deep dive (separate test plan if needed).
- Amazon Integrated Media Channel–specific flows (e.g. Product Asset Source download/mapping) unless explicitly in scope.
- RPF and Hybrid display template flows (covered in their own test plans).
- Performance/load and accessibility (unless added later).

---

## 4. Critical Test Points (UYOA-Specific)

| Check | Requirement |
|-------|-------------|
| **Creative Asset Source** | Must be **OFF (unchecked)** for UYOA in Select Creative Master modal. |
| **Studio selection** | Use **Dynamic Canvas Studio** only; do not use Creative Design Studio for UYOA. |
| **Upload path** | Use **Upload from Local** in Select Creative Master modal. |
| **Asset parsing** | After upload, system auto-parses assets; names auto-generated; no manual feed. |
| **Product Asset Source** | Auto-generated at template step; no manual feed upload. |
| **Map Assets modal** | Opened via **Connect/Map icon** (orange border) above Asset Source table. |
| **File size warning** | If master > 400KB, warning may appear; dismiss by clicking anywhere or OK. |
| **Draft modal** | If draft exists, "Discard Draft" must be used before continuing. |

---

## 5. Test Scenarios

### 5.1 Step 1 – Creative Master Upload & Resizer

#### Scenario 1.1: Upload Creative Master from Local and Publish

**Priority:** P1  
**Tags:** `@uyoa`, `@creative-master`, `@happy-path`, `@smoke`

**Preconditions:**

- User has Template Account access.
- Design file (PSD or HTML5) or packaged ZIP available locally.

**Steps:**

1. Navigate to Ads → Creative Design Studio.
2. Select design file: Upload from Local (PSD/HTML5) or Import from Figma.
3. Configure setup and design file parameters.
4. In Design File section, generate Creative Master.
5. Select required ad dimensions (e.g. 1:1, 9:16, 16:9).
6. Edit assets/layers as needed.
7. Publish all new creative masters for ad creation.

**Expected:**

- Creative Master generated and published; available for ad creation.

---

#### Scenario 1.2: Generate Creative Masters for Multiple Ad Dimensions

**Priority:** P2  
**Tags:** `@uyoa`, `@creative-master`, `@parameterized`, `@dimensions`

**Steps:**

- Same as 1.1 with multiple dimensions selected (e.g. 300x250, 160x600, 728x90).
- Verify Creative Master Resizer generates masters for each dimension.
- Publish all.

**Expected:**

- One creative master per dimension; all published and usable in ad creation.

---

### 5.2 Step 2 – Ad Creation Workflow (UYOA)

#### Scenario 2.1: Create UYOA Banner Ad – Happy Path

**Priority:** P0  
**Tags:** `@uyoa`, `@ad-creation`, `@happy-path`, `@smoke`, `@banner`

**Preconditions:**

- Creative Master (ZIP) available; size &lt; 400KB preferred to avoid warning.
- User in Template Account.

**Steps:**

1. Navigate to Ads; click "+ Create new Ad".
2. If "Advertisement Draft" / draft modal appears, click "Discard Draft".
3. Confirm Banner ad type selected (default).
4. Click **Dynamic Canvas Studio** (do not select Creative Design Studio).
5. In Select Creative Master modal:
   - Select **Upload from Local**.
   - Confirm **Enable Creative Asset Source** is **OFF**.
   - Select Ad Unit Type (e.g. IAB Medium Rectangle 300x250).
   - Upload master ZIP (drag & drop or Browse and Upload).
6. If file size warning (&gt; 400KB) appears, dismiss (click anywhere or OK).
7. Wait for auto-parse; verify ad configuration page opens.
8. Verify Assets section shows parsed assets (e.g. Productimage, BrandLogo, RetailerLogo, ProductName, CTACopy).
9. Verify "Create New Asset source" table and auto-mapping message.
10. Click **Connect/Map** icon (orange border) above Asset Source table.
11. In "Map Assets with Asset Source Columns" modal: verify/update mappings; Save.
12. Complete ad configuration and save.

**Expected:**

- Ad created with UYOA path; Creative Asset Source never enabled; assets auto-parsed and mappable.

---

#### Scenario 2.2: Verify Creative Asset Source Stays OFF (UYOA)

**Priority:** P1  
**Tags:** `@uyoa`, `@ad-creation`, `@validation`, `@critical`

**Steps:**

- Follow Steps 1–5 of Scenario 2.1.
- Before and after upload, assert **Enable Creative Asset Source** toggle is OFF (unchecked).
- Complete upload and open Map Assets modal; complete flow.

**Expected:**

- Toggle remains OFF throughout; no feed-based asset source enabled.

---

#### Scenario 2.3: Draft Modal – Discard and Continue

**Priority:** P2  
**Tags:** `@uyoa`, `@ad-creation`, `@draft`, `@edge-case`

**Preconditions:**

- An existing draft ad is present (e.g. from previous run).

**Steps:**

1. Navigate to Ads; click "+ Create new Ad".
2. If draft modal appears, click "Discard Draft".
3. Proceed to select Dynamic Canvas Studio and Upload from Local; upload master ZIP.
4. Complete minimal ad configuration and save.

**Expected:**

- Draft discarded; new ad creation continues without using draft.

---

#### Scenario 2.4: File Size Warning When Master &gt; 400KB

**Priority:** P2  
**Tags:** `@uyoa`, `@ad-creation`, `@validation`, `@file-size`

**Preconditions:**

- Creative Master ZIP &gt; 400KB.

**Steps:**

1. Reach Select Creative Master modal; Upload from Local; upload large ZIP.
2. Verify warning appears: message about 400KB, data truncation, performance.
3. Dismiss by clicking anywhere on screen (or OK).
4. Verify upload still completes and ad configuration page opens.

**Expected:**

- Warning shown; dismissible; user can continue.

---

#### Scenario 2.5: Map Assets Modal – Verify and Save Mappings

**Priority:** P1  
**Tags:** `@uyoa`, `@ad-creation`, `@asset-mapping`, `@happy-path`

**Steps:**

- Complete upload and land on ad configuration page.
- Click Connect/Map icon; open "Map Assets with Asset Source Columns".
- Verify header (Ad Unit Type, Dimension, Creative Master, Asset Source).
- Verify static column mapping section (Creative Name, Creative Group, Reporting Key, Clickthrough URL, etc.).
- Verify dynamic asset rows match parsed assets; adjust mappings if needed.
- Save; return to ad configuration; save ad.

**Expected:**

- Mappings saved; ad configuration reflects them.

---

#### Scenario 2.6: Asset Source Table Actions

**Priority:** P2  
**Tags:** `@uyoa`, `@ad-creation`, `@table-actions`

**Steps:**

- On ad configuration page, use table actions:
  - Add Column; Edit Column Names; Clone Row; Delete Row(s); Delete Column(s).
  - Configure Advanced Parameters; Auto Refresh toggle.
- Verify no regression in opening Map Assets modal and saving.

**Expected:**

- All actions work; asset source and mapping flow remain valid.

---

#### Scenario 2.7: Create Ad Variants for Multiple Ad Sizes

**Priority:** P1  
**Tags:** `@uyoa`, `@ad-creation`, `@variants`, `@multi-size`

**Steps:**

- After saving first UYOA ad (e.g. 300x250), create variants for other sizes (e.g. 160x600, 728x90) using same or different creative masters.
- Verify asset mapping consistency across variants.

**Expected:**

- Multiple ad variants created; mapping consistent; no Creative Asset Source used.

---

### 5.3 Step 3 – Template Creation Workflow

#### Scenario 3.1: Create DaVinci Commerce Template from UYOA Ad

**Priority:** P0  
**Tags:** `@uyoa`, `@template-creation`, `@happy-path`, `@smoke`

**Preconditions:**

- UYOA ad created and saved in Step 2.

**Steps:**

1. Navigate to Templates → Create DaVinci Commerce Template.
2. Choose ad created in Step 2 (UYOA ad).
3. Review Source of Product Information: verify **Product Asset Source is auto-generated** (no manual feed upload).
4. Select Product Selection Method.
5. Fill required template details; save.

**Expected:**

- Template created; linked to UYOA ad; Product Asset Source auto-generated.

---

#### Scenario 3.2: Verify Product Asset Source Auto-Generated (No Feed Upload)

**Priority:** P1  
**Tags:** `@uyoa`, `@template-creation`, `@validation`, `@critical`

**Steps:**

- In template creation, after selecting UYOA ad, verify:
  - No manual product/offer feed upload required.
  - Product Asset Source appears as auto-generated (or equivalent indication per UI).

**Expected:**

- No feed upload step; Product Asset Source is system-generated for UYOA.

---

### 5.4 Negative / Validation

#### Scenario 4.1: UYOA Ad Creation – Dynamic Canvas Studio Only

**Priority:** P2  
**Tags:** `@uyoa`, `@ad-creation`, `@negative`

**Steps:**

- On Create Ad page, attempt to use **Creative Design Studio** for a flow that should be UYOA (upload own assets).
- Document expected behavior (e.g. guidance to use Dynamic Canvas Studio for upload path).

**Expected:**

- Test validates correct studio choice for UYOA (Dynamic Canvas Studio).

---

#### Scenario 4.2: Template Creation – Ad Not Selected

**Priority:** P2  
**Tags:** `@uyoa`, `@template-creation`, `@negative`, `@validation`

**Steps:**

- Navigate to Create DaVinci Commerce Template; do not select an ad; attempt to save or proceed.

**Expected:**

- Validation prevents proceeding without ad selection (or clear error).

---

### 5.5 Parameterized / Data-Driven

#### Scenario 5.1: UYOA with Multiple Creative Master Sources

**Priority:** P2  
**Tags:** `@uyoa`, `@parameterized`, `@creative-master`

**Parameters:**

- Creative Master source: Upload from Local (ZIP), Import from Figma (if available).

**Steps:**

- For each source, run a minimal happy path: upload/import → parse → Map Assets → save ad → create template.

**Expected:**

- Both supported sources work for UYOA path; Creative Asset Source remains OFF.

---

#### Scenario 5.2: UYOA with Multiple Ad Unit Types

**Priority:** P2  
**Tags:** `@uyoa`, `@parameterized`, `@ad-unit-type`

**Parameters:**

- Ad Unit Type: e.g. IAB Medium Rectangle (300x250), IAB Leaderboard (728x90), IAB Wide Skyscraper (160x600).

**Steps:**

- Create UYOA ad for each type; verify upload, parse, mapping, save.

**Expected:**

- All selected ad unit types work with UYOA flow.

---

## 6. UI Elements & Selectors (Summary)

Relevant patterns and locators are in `platform-knowledge/ui-patterns/uyoa-banner-ad-creation-ui.md`. Key points:

- **Create Ad page:** `/apps/accounts/<account-id>/ads/new/banner/new?origin=ad-list`
- **Banner:** Default; highlighted (e.g. purple).
- **Dynamic Canvas Studio:** Card/button with upload icon (use for UYOA).
- **Select Creative Master modal:** Upload from Local; Enable Creative Asset Source (OFF for UYOA); drag & drop / Browse and Upload.
- **Ad configuration page:** `/apps/accounts/<account-id>/ads/new/banner/<dimension>/customAsset.<asset-id>/edit`
- **Connect/Map button:** Orange border; above "Create New Asset source" table; opens Map Assets modal.
- **Map Assets modal:** Static column mapping (Creative Name, Creative Group, Reporting Key, etc.); dynamic asset rows; Save/Cancel.
- **Draft modal:** "Discard Draft" to continue.
- **400KB warning:** Dismiss by clicking anywhere or OK.

---

## 7. Test Data & Environment

- **Environment:** Driven by `TEST_ENV` (e.g. qa3); use `loadEnvironmentConfig(envName)` and environment-specific credentials/Template Account ID.
- **Test data:** Centralize in a config module (e.g. `config/test-data/uyoa-display-template.ts`) for:
  - Creative Master file paths or names (per env).
  - Ad unit types and dimensions.
  - Template name prefix; Product Selection Method.
- **Session:** Sequential login tests; single session per run to avoid conflicts.

---

## 8. Tags Summary

| Tag | Use |
|-----|-----|
| `@uyoa` | All UYOA display template scenarios |
| `@creative-master` | Step 1 – Creative Master upload/resizer |
| `@ad-creation` | Step 2 – Ad creation |
| `@template-creation` | Step 3 – Template creation |
| `@happy-path` | Happy path flows |
| `@smoke` | Smoke-critical scenarios |
| `@validation` / `@negative` | Validation and negative cases |
| `@asset-mapping` | Asset/column mapping |
| `@parameterized` | Data-driven / parameterized runs |

---

## 9. Success Criteria

- All P0 scenarios pass for UYOA path (Creative Master → Ad → Template).
- **Creative Asset Source** is never enabled in UYOA ad creation.
- **Dynamic Canvas Studio** + **Upload from Local** used; assets auto-parsed; Map Assets modal works.
- Template creation uses auto-generated Product Asset Source; no manual feed upload for UYOA.
- Draft and file size warning handling do not block happy path.

---

**Source:** Based on [Jivox UYOA Display Template documentation](https://docs.jivox.com/davinci-commerce-ai/upload-your-own-assets--uyoa--display-template) and internal workflow/UI docs (`uyoa-display-template-workflow.md`, `uyoa-banner-ad-creation-ui.md`).  
**Last Updated:** 2026-03-06
