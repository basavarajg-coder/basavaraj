> **IQ account:** Same RPF rules as **Template account**. **Edit the Template copy first** to avoid drift: `platform-knowledge/davinci-commerce-products/commerce-content-studio/template-account/ads/banner/rpf-adcreation.md`

---

# RPF banner ad creation (Retailer Product Feed)

**Applies to:** **Template account** and **IQ account** — same **Banner / Dynamic Canvas** UI as **`creating-banner-ads.md`**. This file only describes what changes for **RPF** (feed-backed creative).

**Shared steps (do not duplicate):** **`common.md`** → **`creating-banner-ads.md`** (Ads → Create new Ad → Banner → Dynamic Canvas → master upload / selection → asset table → map → IAB units → Save & Exit).

---

## Before ad creation: feeds

RPF needs **product and/or offer** data as **Feed** asset sources (**Assets** → add/configure source, external URL type, field mapping, optional transformation, save).

**UI detail / mapping patterns:** `../../assets/asset-sources-supplement.md`

---

## RPF-specific during Banner ad creation

1. **Enable Creative Asset Source** — set **ON** in the **Select Creative Master** / upload step so the UI binds **feed** columns to creative assets (contrast **UYOA:** toggle **OFF** in `uyoa-ad-creation.md`). *Healing hint:* implementation may expose the control under names such as **`offerFeedToggle`** — align with current DOM.

2. **Complete both mappings** — **Product Asset Source** (and **offer** feed if used) **plus** **Creative Asset Source** field mapping so catalog/offer data lines up with creative placeholders.

3. **Verify auto-mapping** — Same auto-map copy as the generic flow; adjust wrong columns before creative generation.

4. **Multiple IAB sizes** — Same loop as **`creating-banner-ads.md`**; keep feed ↔ asset mapping **consistent** across variants.

---

## After the ad: display template

Template builder: choose this **ad**; **product / offer information** comes from the **feeds** configured above (not the UYOA “upload-only” model). **Workflow:** `platform-knowledge/workflows/template-creation-workflow.md`

---

## RPF vs UYOA (one line each)

| | **UYOA** | **RPF** |
|---|----------|---------|
| **Enable Creative Asset Source** | **OFF** | **ON** |
| **Product / offer data** | From uploaded master path | **Feed** asset sources |
| **Doc** | `uyoa-ad-creation.md` | This file |

**Hybrid** (product feed + offer Excel on creative side): `hybrid-adcreation.md`

---

## Related

| Topic | File |
|--------|------|
| Ads shell | `common.md` |
| Banner steps + screens | `creating-banner-ads.md` |
| Upload-only (no feed toggle) | `uyoa-ad-creation.md` |
| Locators / modals | `platform-knowledge/ui-patterns/uyoa-banner-ad-creation-ui.md` |

Last updated: 2026-04-19
