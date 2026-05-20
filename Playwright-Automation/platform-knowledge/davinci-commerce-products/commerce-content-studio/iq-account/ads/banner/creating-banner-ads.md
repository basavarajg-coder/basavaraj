> **IQ account:** Same Banner flow as **Template account**. **Edit the Template copy first** to avoid drift: `platform-knowledge/davinci-commerce-products/commerce-content-studio/template-account/ads/banner/creating-banner-ads.md`

---

# Banner ad creation (Dynamic Canvas — upload ZIP)

**Applies to:** **Template account** and **IQ account** (identical flow).

**Prerequisite:** Complete **Ads list → Create new Ad** from `common.md`.

**Paths only** — use `getEnvConfig()`; do not hard-code hosts.

---

## Flow (happy path + branches)

| Step | Action | UI |
|------|--------|-----|
| **1** | Open **Ads**, click **`+ Create new Ad`** | See `common.md` |
| **2** | Keep **Banner** selected | Default on Create Ad page; pink outline on **Banner**; subtitle about multi-screen / IAB packages — **no need to switch** type |
| **3** | Click **Dynamic Canvas Studio** | Left card (upload-style icon); **Creative Design Studio** is the other card |
| **4** | In **Select Creative Master**, choose **Upload from Local** | Left rail: **Choose From Creative Master Collections** \| **Upload from Local** \| **Import from Figma** |
| **5** | Attach **ZIP** | **Ad Unit Type** dropdown (e.g. IAB Medium Rectangle (300×250)); **Enable Creative Asset Source** only when using a feed-style path — **OFF** for **UYOA** (`uyoa-ad-creation.md`); dashed **Drag & Drop** zone + **`Browse and Upload`** |
| **6** | If **Warning** modal appears | Title **Warning** (e.g. file **> 400KB**, truncation / performance) → **`Ok`** — **optional**; not shown for every master |
| **7** | **Select asset source** | **Select Asset Source** / **Create New Asset source** dropdown — pick the source for your data (**UYOA:** the one tied to **this upload** — see `uyoa-ad-creation.md`); system may auto-map matching column names |
| **8** | **Map assets** | Carousel **Assets (N)**; open **Map Assets with Asset Source Columns** (toolbar map / connect icon — see UYOA doc); map columns; **Save** in modal; heed red warning on **column names** before saving ad unit |
| **9** | **`+ Add New IAB Banner Unit`** | Adds another IAB size — then repeat from **step 2** (Banner stays default → **Dynamic Canvas Studio** → upload → …) for each additional unit |
| **10** | **Save & Exit** | After all desired units are configured: **`Save & Exit`** (also **Save Ad**, **Cancel** on summary) |

**Additional banner units on the summary page:** Use **`+ Add new Banner Unit`** when managing units from the list view; same underlying flow as step **9** / repeat-from-**2** above.

---

## Screens (concise)

### Create Ad — Banner + studios

- Type row: **Banner** selected; description under row.
- Cards: **Dynamic Canvas Studio** | **Creative Design Studio**.

### Select Creative Master (modal)

- Title **Select Creative Master**; **X** close.
- Right side: **Ad Unit Type**, **Enable Creative Asset Source**, upload area or collections table (**Creative Master Name**, **Date Created**, **Actions**, pagination, **Import**).

### Configuration / asset workspace

- **Select Creative Master** dropdown, preview, **Default Creative Master** toggle, **Layout Settings**, **Upload New Creative Master** / **Refresh**.
- **Assets** carousel: slots like **ProductImage**, **BrandLogo**, **RetailerLogo**, **ProductName**, **CTACopy**; **Dynamic** toggle; search.
- **Create New Asset source** dropdown + mapping **table** (Creative Name, Creative Group, Reporting Key, asset columns…).
- Toolbar: upload, download, **map/automap**, add row, search, more (⋯).

### Map Assets modal

- Pink metadata: **Ad Unit Type**, **Ad Unit Dimension**, **Creative Master**, **Asset Source**; info line on **Reporting Key** format.
- Upper block: dropdowns for **Creative Name**, **Creative Group**, **Reporting Key**, **Clickthrough URL**, **Asset Variant**, **Placement**, geo/date/weight fields as applicable.
- Lower block: **Creative Master Asset** ↔ **Asset Source Column** per dynamic field; note that dynamics default to mapped columns; **Save** / **Cancel**.

### Banner units summary

- Copy such as **N IAB banner units**; table per unit (**Creative Master**, **Date Modified**, **Options**); **`+ Add new Banner Unit`**; **Advanced Parameters** link; **Save Ad**, **Save & Exit**, **Cancel**.

---

## Automation note

Detailed selectors, **data-testid**, transformation checkboxes, and edge cases remain in **`platform-knowledge/ui-patterns/uyoa-banner-ad-creation-ui.md`**. **UYOA asset-source rules:** `uyoa-ad-creation.md`. **RPF (feeds + toggle ON):** `rpf-adcreation.md`. **Hybrid (toggle ON + offer Excel):** `hybrid-adcreation.md`.

Last updated: 2026-04-19
