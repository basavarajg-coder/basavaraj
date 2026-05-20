# Build a DaVinci Template (Commerce Content Studio)

Create a **DaVinci Commerce** template from an **existing ad** in the **Template** account. Used later in **Commerce Media Campaign Manager** and DaVinci retail flows — see `../../commerce-media-campaign-manager/README.md`.

**Shared steps (all DaVinci template variants):** `shared-configuration.md` · **Hub:** `../index.md`

**Path (typical):** `/apps/accounts/{accountId}/templates/new` — use env `baseUrl`; no hard-coded hosts or ids.

---

## Entry

**Templates** list → card **Build a DaVinci Template** → primary control (e.g. **Create DaVinci Commerce Template**) → this page.

---

## Page header

| Element | Copy / behavior |
|---------|------------------|
| **Title** | **Build a DaVinci Template** |
| **Subtitle** | *Take an existing ad and add to the DaVinci Commerce template library so you can get started launching commerce media campaigns quickly.* |

Chrome: DaVinci Commerce header (**Home**, **Help**, profile); left rail **Templates** active (magenta).

---

## Accordion: Template Configuration (usually open first)

| Field / control | UI |
|-----------------|-----|
| **Section** | **Template Configuration** — expand/collapse (**−** / **+**). |
| **Ad Name** | Text field; may show a **default generated name** (timestamped **Jivox Ad - …**) until the user picks another ad via **Select Ad** (pattern in `shared-configuration.md`). |
| **Source of Product Information** | Read-only / **not editable** — shows linked feed or asset source label plus tag **Product Asset Source** (accent). Trailing control (e.g. **chevrons**) opens picker if the build allows change (often fixed from ad). |
| **Product Selection Method** | Dropdown: **Fixed Product Selection** vs **Dynamic Product Selection** with in-list help text (manual activation vs DecisionGraph / Edit Campaign for dynamic). |
| **Update** | Purple — applies configuration block and opens **Product Selection Method** confirmation modal → **Proceed** then unlocks **Template Details** (see `shared-configuration.md`). |

**Footer of main card (early step):** **Cancel** (dark) · **Save Template** (often **disabled** until later steps complete).

---

## Accordion: Template Details

Collapsed (**+**) until **Template Configuration** is confirmed via **Update** → **Proceed** on the product-method modal.

When expanded:

| Field | Type |
|-------|------|
| **Selected Ad(s)** | Read-only — chosen ad name(s). |
| **Ad Format** | Read-only — e.g. **Banner**. |
| **Ad Sizes** | Read-only — e.g. **IAB Medium Rectangle (160x600)**. |
| **Template Name** * | Text. |
| **Template Category** * | Dropdown. |
| **Retailer** * | Dropdown (may show logo in review). |
| **Inventory Type** * | Dropdown. |
| **Creative Style** * | Dropdown. |
| **Click-Through URL** * | Text / URL. |
| **Template Description** | Optional textarea (*Quick synopsis*). |

**Actions:** **Go Back** (dark) · **Update** (purple) — validates required fields; on success opens **Review Template Attributes** and can enable **Save Template** globally.

---

## Select Ad modal

Full structure: **`shared-configuration.md` § Select Ad modal (DaVinci pattern)**. Confirm selection with **Ok**; handle **Change Template Ad** if switching ads after configuring.

---

## Accordion: Review Template Attributes

After **Template Details** → **Update**:

| Area | Content |
|------|---------|
| **Header** | Template **name**; **tags** (accent chips, e.g. category / channel). |
| **Summary lines** | **Ad Format** (tag), **Retailer** (name/logo), **Source of Product Information** (tag, e.g. upload vs feed label), **Template Type** (e.g. **Standard**, success color), **Template Description**. |
| **Element ↔ column table** | Rows: creative **Element Name** ↔ feed **Column Name** (dynamic keys per creative). |
| **Show required fields** | Expandable — e.g. **Reporting Key**, **Creative Group**, **Creative Name** mapped to columns. |
| **Right column** | **Available dimensions** (chips, e.g. `160x600`) + **Creative Master** preview (banner), zoom/info icons when shown. |

**Footer:** **Cancel** · **Save Template** (accent, **enabled** when validation passes).

---

## Save & verify

1. Click **Save Template**.  
2. Expect navigation back to **`/apps/accounts/{accountId}/templates`**.  
3. Row on **DaVinci Templates** tab: name, product method (e.g. **Fixed**), dates, status (e.g. **Ready for DaVinci** — per build).  
4. **Asset source consistency** error path — see `shared-configuration.md` § Asset source mapping rule.

---

## Automation hints

- Assert **title** + **Template Configuration** visibility before interaction.  
- **Source of Product Information:** assert **disabled** / non-editable, not specific tenant feed names.  
- **Modals:** **Select Ad**, **Product Selection Method**, optional **Change Template Ad** — short timeouts + role-based buttons.  
- **Save Template:** prefer **enabled** check + URL or list row over toast-only success.

Last updated: 2026-04-18
