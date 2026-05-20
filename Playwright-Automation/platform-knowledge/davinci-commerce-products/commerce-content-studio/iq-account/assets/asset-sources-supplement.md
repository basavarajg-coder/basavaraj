# Commerce Content Studio — Asset sources & assets (supplement)

**Companion** to **`../assets/index.md`** in this **IQ** account tree. **Same** Asset Source / Manage Asset behavior exists for **Template** accounts — mirror file: **`../../template-account/asset-source/asset-sources-supplement.md`**.

Use this file for **Manage Asset** card detail, **deeper automation**, **archive/async**, **system-generated** behavior, and a **compact test matrix**.

**Paths only** — `baseUrl` / `getEnvConfig()`; no hard-coded hosts.

---

## Manage Asset (second card on Assets)

Not the same surface as **Manage Asset Source**.

| Topic | Detail |
|-------|--------|
| **Purpose** | Upload and organize **files**: images, video, **custom fonts**, other media. |
| **Typical capabilities** | Single / bulk upload; search / filter; preview; delete or archive unused files; optional folders/categories (per build). |

---

## Create / save — verification (automation detail)

- After **Create & Validate**, **Save**, or multi-step **Continue**, a **toast may or may not** appear — **always** assert the new or updated row on the **Asset Source** tab (or the next wizard step), not only on success text.
- **Archive request:** Backend may respond with a success string such as *request to archive asset source submitted* while the UI still shows the row on the active tab — treat as **async job**; poll **Archived** tab.

---

## Archive & unarchive (reference)

| Step | Action |
|------|--------|
| **Archive** | **Asset Source** tab → **Options** → trash/archive → confirm **“Are you sure you want to archive …?”** → **Yes**. |
| **Wait** | Often **~2–3 minutes** before the row appears under **Archived Asset Source**. |
| **Unarchive** | **Archived Asset Source** tab → **Options** → circular **restore** → confirm **“… unarchive …?”** → **Yes** → row returns to **Asset Source** tab. |

While archived, the source should **not** be usable in ad/campaign flows until restored.

---

## System Generated Asset Source tab

| Item | Behavior |
|------|----------|
| **List** | Sources produced by system pipelines (e.g. generated image/video outputs) and processing metadata. |
| **Search** | Top-level search by name/keyword. |
| **Options** | Typical: **video generation status** (opens modal/window — **Ok** to dismiss), **CSV** / **Excel** download. |
| **Expand row** | **+** / expand → nested table; **Display** page size; **Search Asset Source \<name\>** scoped to that source; asset rows, metadata, previews. |
| **Status semantics** | Pending / processing / completed / failed (labels vary). |

---

## Archived Asset Source tab

- Browse archived sources; search/filter when offered.
- **Restore** (unarchive) as above; **permanent delete** only if the build exposes it.

---

## Feed mode — refresh & connection (after URL is saved)

| Topic | Notes |
|-------|--------|
| **Manual refresh** | User-triggered refresh from row **Options** when shown. |
| **Scheduled** | **Schedule Feed** + frequency (**Daily** / **Weekly** / **Hourly**) + start time + **End Date** (wizard fields). |
| **Before save** | Use **Test connection** / **Refresh now** style controls when the form offers them. |

---

## Validation & errors (typical)

| Area | Checks |
|------|--------|
| **File upload** | CSV/XLSX format; size limits; required columns; duplicate keys where enforced. |
| **External** | URL/endpoint shape; auth failure; timeout; TLS/network; wrong **Content Type** vs payload. |

---

## Condensed test matrix (Commerce Assets)

| # | Scenario | Pass hint |
|---|----------|-----------|
| 1 | **Create — Upload** | Map columns → submit → **row** on **Asset Source** tab; spot-check sample data / download. |
| 2 | **Create — Feed** | Each **URL Type** you care about (HTTP, S3, FTP, SFTP, SharePoint, Google) — connection + **Continue** chain → row appears; optional schedule tick. |
| 3 | **Edit** | Change mapping or URL → save → row reflects **Date Modified** / config. |
| 4 | **Download** | CSV and/or Excel from **Options**; open file sanity. |
| 5 | **Archive** | Confirm dialog → **poll Archived tab** up to ~3 min → row gone from active tab. |
| 6 | **Unarchive** | Restore from Archived → row back on **Asset Source** tab. |
| 7 | **System Generated** | Search; status modal; download; expand + inner search + pagination. |
| 8 | **Manage Asset card** | Upload media/font; search/preview/delete as exposed. |

---

## Vendor documentation

- [Assets & asset sources](https://docs.jivox.com/jivox-documentation/assets---asset-sources)  
- [Manage asset source](https://docs.jivox.com/jivox-documentation/manage-asset-source)  
- [System generated asset source](https://docs.jivox.com/jivox-documentation/system-generated-asset-source)  
- [Archiving asset sources](https://docs.jivox.com/jivox-documentation/archiving-asset-sources)  
- [Manage asset](https://docs.jivox.com/jivox-documentation/manage-asset)  
- [Adding a feed (vendor)](https://docs.jivox.com/davinci-commerce-ai/adding-a-feed)

---

## Related in repo

- **Primary UI (IQ):** `../assets/index.md` · **Twin UI (Template):** `../../template-account/assets/index.md`  
- **Accounts list / types:** `../../accounts/all-accounts.md`

Last updated: 2026-04-18
