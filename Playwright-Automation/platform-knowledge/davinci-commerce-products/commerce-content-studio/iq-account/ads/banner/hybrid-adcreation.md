> **IQ account:** Same Hybrid rules as **Template account**. **Edit the Template copy first** to avoid drift: `platform-knowledge/davinci-commerce-products/commerce-content-studio/template-account/ads/banner/hybrid-adcreation.md`

---

# Hybrid banner ad creation (product feed + offer Excel)

**Applies to:** **Template account** and **IQ account** — same **Banner / Dynamic Canvas** UI as **`creating-banner-ads.md`**. This file only describes what changes for **Hybrid** (product **feed** + **offer** data supplied as an **uploaded Excel** for creative-side mapping).

**Shared steps (do not duplicate):** **`common.md`** → **`creating-banner-ads.md`**.

---

## Before ad creation: product feed

Configure the **product** feed as a **Feed** asset source under **Assets** (name, URL, mapping to required columns, save). Offer-side “elements” used in Hybrid are prepared as an **Excel** during ad creation (not fully duplicated in Step 1 like a second live feed).

**Feed UI patterns:** `../../assets/asset-sources-supplement.md`

---

## Hybrid-specific during Banner ad creation

1. **Enable Creative Asset Source** — **ON** (same gate as **`rpf-adcreation.md`**; **OFF** for **`uyoa-ad-creation.md`**). *Healing hint:* control may appear as **`offerFeedToggle`** — confirm in DOM.

2. **Product Asset Source** — Map to your **uploaded / configured product feed** (same family of work as RPF).

3. **Creative Asset Source — Excel** — Download the **Excel** representation of the **offer** feed (customizable offer fields), then use **Upload Asset Source** (or equivalent) in the **Creative Asset Source** area and upload that file so creative columns can be mapped to offer-driven fields.

4. **Creative Asset Source mapping** — Map asset fields **and** **Offer ID** and **Reporting Key** as required by your build.

5. **Offer ID ↔ Product ID** — **Offer ID** (product / offer asset side) must **match** **Product ID** so product rows link to the correct offer rows. **Verify before** saving / generating across variants.

6. **Auto-mapping & variants** — Review system auto-maps; repeat the **Banner** unit loop per **`creating-banner-ads.md`**; keep mappings **consistent** across IAB sizes.

---

## After the ad: display template

Pick this **ad** in the template wizard; product info follows the configured **product feed**; offer/creative linkage reflects the **Hybrid** setup. **Workflow:** `platform-knowledge/workflows/template-creation-workflow.md`

---

## Hybrid vs RPF (one glance)

| | **RPF** | **Hybrid** |
|---|---------|------------|
| **Creative Asset Source** | ON; maps feeds (product/offer as configured) | ON; **Creative** side adds **Excel upload** for offer-style columns |
| **Doc** | `rpf-adcreation.md` | This file |

**UYOA:** `uyoa-ad-creation.md` (toggle **OFF**).

---

## Related

| Topic | File |
|--------|------|
| Ads shell | `common.md` |
| Banner steps | `creating-banner-ads.md` |
| RPF (feeds, toggle ON, no Excel emphasis) | `rpf-adcreation.md` |
| UYOA | `uyoa-ad-creation.md` |
| Locators / modals | `platform-knowledge/ui-patterns/uyoa-banner-ad-creation-ui.md` |

Last updated: 2026-04-19
