# Template account — Assets

**Scope:** **Assets** in a **Template** account (sidebar shows **Templates** under **Ads**). **Manage Asset Source** and **Manage Asset** behave the **same** as in an **IQ** account — only account context differs. Twin doc: `../../iq-account/assets/index.md`.

**Index:** `../index.md` · **All Accounts:** `../../accounts/all-accounts.md`

---

## How you reach this page

**All Accounts** → open the org **Template** account (name ends with **`_Template_Account`**) → account sidebar **Assets** (magenta when active).

---

## URL / route (pattern)

- Observed pattern includes **`/studio/manageAssets.php`** with an account/context **`id`** query (opaque encoding per env).
- Use **`baseUrl` / `getEnvConfig()`**; do not hard-code hosts, tenants, or ids.

---

## Breadcrumb / title

- Breadcrumb-style path such as **`All Accounts >> {account} >> Assets`** (labels vary).
- Page title often **`{Account display name} - Assets`** (accent styling).

---

## Global chrome

| Area | UI |
|------|-----|
| **Header** | DaVinci Commerce; **Home**; **Help**; **profile**; **Work** when shown. |
| **Account sidebar** | **Assets** active; **Dashboard**, **Creative Masters**, **Ads**, **Templates**, **Media Plan**, **Reporting & Analytics** (chevron if submenu), **Downloads**, **Product Documentation** (external). |

---

## Two entry cards (top of Assets)

| Card | When selected | Copy (typical) |
|------|----------------|----------------|
| **Manage Asset Source** | Pink / primary outline | *Creating and managing asset sources as well as feeds happens here.* |
| **Manage Asset** | Neutral until chosen | *Uploading and managing image assets, custom fonts, etc. can be done through this real estate.* |

**Manage Asset Source** opens the tabbed **feeds / asset sources** experience below. **Manage Asset** is the separate upload/library surface for files (images, video, fonts, etc.) — detail TBD in same card flow.

---

## Manage Asset Source — tabs

| Tab | Contents |
|-----|----------|
| **Asset Source** | User-created / configured sources (main grid). |
| **System Generated Asset Source** | System-built sources (e.g. image/video generation pipelines) + status / downloads. |
| **Archived Asset Source** | User-archived sources; restore available. |

*(Tab labels may omit “Source” suffix on some builds — match live UI.)*

---

## Asset Source tab — list & toolbar

| Control | Purpose |
|---------|---------|
| **Display** | Page size dropdown (e.g. 10 rows). |
| **Search** | Field such as **Search Asset Sources :** (by name / keywords). |
| **Table** | Sortable columns where chevrons are shown (e.g. **Date Modified**). |
| **Pagination** | Page numbers + range text (e.g. **Showing 1 to 10 of 75 Asset Sources**). |

### Columns (typical)

| Column | Notes |
|--------|--------|
| **Expand** | **+** / row expand for nested rows or details. |
| **Asset Source Name** | Identifier / feed name. |
| **Mapped Campaigns** | Icon affordance (e.g. card / mapping). |
| **Key Columns** | Icon affordance (grid / schema). |
| **Sample Data** | Icon affordance (data / cylinder). |
| **Date Modified** | Timestamp. |
| **Options** | Row actions (below). |

### Options column (row actions)

Typical icons (availability varies by row type / permissions):

| Action | Icon / control |
|--------|----------------|
| **Edit** | Pencil |
| **Download / export** | Tray / arrow |
| **Clone** | Duplicate (not on every row) |
| **Delete / archive** | Trash (archive flow — see below) |
| **Refresh** | Sync / refresh (often for external feeds) |

---

## Create New Asset Source (wizard)

Collapsible section title: **Create New Asset Source** (chevron).

### Common fields

| Field | Notes |
|-------|--------|
| **Asset Source Name** | Required; unique per policy. |
| **Mode** | **Upload** · **Feed** · **Real-time Lookup** (radio). |
| **Geo Feed** | Checkbox; when on, **Latitude** / **Longitude** mapping fields apply. |

### A) Upload mode

| Area | UI |
|------|-----|
| **File** | **Upload File** (primary button) — Excel / CSV. |
| **Update mode** | **Replace** / **Append** (may stay inactive until a file is chosen). |
| **First Row is Title** | Checkbox — first row is headers. |
| **Column mapping** | Text / inputs mapping file columns to platform fields (grouped in UI). Typical fields include: **Creative Name**, **Reporting Key**, **Latitude**, **Longitude**, **Asset Variant**, **Creative Group**, **Weightage**, **Activation Start / End** (tooltips + ISO-like format hints, e.g. `MM-DD-YYYYThh:mm:ss.s+/-hh:mm`), **Clickthrough URL**, **Offer Id**, **Brand**, **Product Name**, **Category**, **Sub Category**, **Product Image**, **Product ID**. |
| **Footer** | **Cancel** (X) · **Create & Validate** (+). |

### B) Feed mode (external source)

| Area | UI |
|------|-----|
| **Asset source type** | **Creative Variant** / **Asset Variant** (second may be disabled). |
| **Schedule Feed** | Checkbox; **Frequency** **Daily** / **Weekly** / **Hourly**; **Start At** hour/min; **End Date** date picker. |
| **URL Type** | Dropdown, e.g. **HTTP**, **S3**, **FTP**, **SFTP**, **Microsoft SharePoint**, **Google Sheets/Drive**. |
| **Connection** | **URL**, **User Name**, **Password**, **Additional Parameters** (as shown). |
| **HTTP method** | **GET** / **POST**. |
| **Content Type** | **XML** / **CSV** / **JSON**. |
| **Enable Transformations** | Checkbox (+ info). |
| **Footer** | **Cancel** · **Continue** (→). |

**Later steps (feed):**

- Preview grid: feed columns with per-column **Include** checkbox.
- **Back** / **Continue** between steps.
- Mapping panel: same logical fields as **Upload** mode, aligned above a **data preview** table (sample rows).
- Final save: **Back** · **+ Save** (labels may vary slightly).

---

## After save — verification (automation)

- **Do not rely** on a single global “success” toast for every step — **confirm** the asset source appears on the **Asset Source** tab (and row data looks correct).
- **Archive:** trash in **Options** → confirmation **“Are you sure you want to archive …?”** → **Yes**. Archiving is **asynchronous** (often **~2–3 minutes**) before the row appears under **Archived Asset Source** — poll / retry.
- **Unarchive:** **Archived Asset Source** tab → restore / circular-arrow in **Options** → confirm → row returns to **Asset Source** tab.

---

## System Generated Asset Source tab (summary)

- Lists auto-generated sources; **Search**; **Options** often include **video generation status**, **CSV** / **Excel** download.
- Expand row: nested pagination, **search within this source**, asset rows / metadata / previews.

---

## Archived Asset Source tab (summary)

- Lists archived sources; search/filter as offered; **restore** and optional permanent delete if the build exposes it.

---

## Concepts (short)

- **Asset source (“feed”):** catalog or stream of product / creative data (file, HTTP, cloud, etc.) used in ads and campaigns.
- **Asset:** single file (image, font, video, …) managed under **Manage Asset** card.

---

## Vendor docs

- [Assets & asset sources](https://docs.jivox.com/jivox-documentation/assets---asset-sources)  
- [Manage asset source](https://docs.jivox.com/jivox-documentation/manage-asset-source)

**Supplement (Manage Asset card, archive/async detail, system-generated, test matrix):** `../asset-source/asset-sources-supplement.md`

Last updated: 2026-04-18
