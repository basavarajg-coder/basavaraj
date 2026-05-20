> **IQ account:** Same Ads UI as **Template account**. **Edit the Template copy first** to avoid drift: `platform-knowledge/davinci-commerce-products/commerce-content-studio/template-account/ads/banner/common.md`

---

# Ads — common steps (all ad types)

**Applies to:** **Commerce Content Studio** — **Template account** and **IQ account** (same Ads UI and routes).

**Paths only** — use `getEnvConfig()` / account URLs; do not hard-code hosts.

**Type-specific flows:** e.g. Banner → `creating-banner-ads.md` in this folder.

---

## 1. Ads list

- **Route pattern:** `/apps/accounts/{accountId}/ads`
- **Title area:** e.g. **Ads** for the account; instructional grey copy about creating an advertisement.
- **Primary action:** **`+ Create new Ad`** (purple, with **+**).
- **Table:** **Ad Name**, **Ad Unit**, **Date Created**, **Date Modified**, **Status**, **Options** (edit, delete, gallery, download, etc.).
- **Filters:** e.g. **Search Ads**, **Filter By Labels** (with search icon).

---

## 2. Draft modal (conditional)

- **When:** Only if an **incomplete draft** exists for a new ad.
- **Action:** **`Discard Draft`** (or **Discard**) — must dismiss before continuing.
- **Automation:** If the modal appears, click discard; otherwise continue.

---

## 3. After **Create new Ad** — shell (every type)

- **Breadcrumbs:** `All Accounts >> {Account Name} >> Create Ad >> {Ad name}` (ad name may be timestamped until renamed).
- **Ad type row:** **Video** | **Banner** | **Mobile** | **Social** | **Native** — each as a selectable tab/card with icon; **subtitle** under the row describes the **currently selected** type.
- **Studio / builder area:** Depends on type (e.g. Banner → two large cards — see Banner doc).
- **Footer:** Link **Click here to Configure Advanced Parameters for this Ad** (+ help); **`X Cancel`** (dark).

---

## 4. URLs (automation)

- **New ad (example pattern):** `/apps/accounts/{accountId}/ads/new/{type}/new?origin=ad-list` (e.g. `banner` in path for banner flow).
- **Post-upload / edit asset workspace (example):** `/apps/accounts/{accountId}/ads/new/banner/{id}/customAsset.{assetRef}/edit` — exact segments vary by flow.

---

## 5. Related knowledge

- **Banner (Dynamic Canvas, zip, asset source, IAB units):** `creating-banner-ads.md`
- **UYOA** (uploaded master + **which asset source to select**): `uyoa-ad-creation.md`
- **Deep UI / locators:** `platform-knowledge/ui-patterns/uyoa-banner-ad-creation-ui.md`

Last updated: 2026-04-19
