> **IQ account:** Same UYOA rules as **Template account**. **Edit the Template copy first:** `platform-knowledge/davinci-commerce-products/commerce-content-studio/template-account/ads/banner/uyoa-ad-creation.md`

---

# UYOA banner ad creation (Upload Your Own Assets)

**Applies to:** **Template account** and **IQ account** — same UI as generic Banner flow.

**Do not duplicate the full click path:** Follow **`common.md`** (Ads → Create new Ad) and **`creating-banner-ads.md`** (Banner → Dynamic Canvas → ZIP → map → IAB units → Save & Exit). This file only records **UYOA-specific** rules and **asset source** behavior.

---

## What “UYOA” means here

- **Own creative:** ZIP / master uploaded from **Upload from Local** (not feed-driven creative in the modal).
- **Select Creative Master:** **Enable Creative Asset Source** stays **OFF** (unchecked). If it is ON, you are in a **feed-style** path — see **`rpf-adcreation.md`** or **`hybrid-adcreation.md`**.

---

## Asset source (the UYOA difference)

After the master uploads, the system **parses** assets into the workspace (**Assets (N)** carousel, **Create New Asset source** table).

1. **Select the source that belongs to this upload**  
   In **Select Asset Source** / **Create New Asset source**, pick the entry that matches **this** creative master / upload (often **same or similar name** as the master — e.g. the parsed bundle, not an unrelated catalog feed).

2. **Verify auto-mapping**  
   Message: system auto-mapped where **column names** match asset names — **review** the grid before generating creatives.

3. **Open Map Assets when needed**  
   Use the **map / connect** control above the table (see **`platform-knowledge/ui-patterns/uyoa-banner-ad-creation-ui.md`** for locator detail) → **Map Assets with Asset Source Columns** → adjust **Creative Master Asset** ↔ **Asset Source Column**, static metadata dropdowns if required → **Save**.

4. **Column names**  
   Heed the **red** warning: column renames before saving an ad unit may be **irreversible** after save.

**Optional / edge:** Extra columns, row tools, **⋯** menu (add column, edit column names, clone/delete rows, etc.) — same UI as generic banner; detail in **uyoa-banner-ad-creation-ui.md**.

---

## After ads: templates (one pointer)

For **DaVinci Commerce** display templates built from this ad: choose the **ad** you created; **product / offer asset source** for UYOA is **system-side** (no manual feed upload like RPF). Full template steps: **`platform-knowledge/workflows/template-creation-workflow.md`** (and product docs under **Templates** as applicable).

---

## Related

| Topic | File |
|--------|------|
| Shared Ads shell | `common.md` |
| Generic Banner steps + screens | `creating-banner-ads.md` |
| Locators, modals, transformations | `platform-knowledge/ui-patterns/uyoa-banner-ad-creation-ui.md` |
| RPF (feed + creative asset source ON) | `rpf-adcreation.md` |
| Hybrid (product feed + offer Excel) | `hybrid-adcreation.md` |

Last updated: 2026-04-19
