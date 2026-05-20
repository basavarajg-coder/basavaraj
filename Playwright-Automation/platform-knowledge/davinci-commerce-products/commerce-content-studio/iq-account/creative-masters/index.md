# IQ account — Creative Masters

**Scope:** **Creative Masters** inside an **IQ** account. **Account type:** sidebar under **Ads** shows **Campaigns** — see `../index.md`. **Same page layout as Template** — only account context and data differ; see `../../template-account/creative-masters/index.md` for the parallel Template doc.

**Index:** `../index.md` · **All Accounts:** `../../accounts/all-accounts.md`

**Concepts (Creative Master, assets, variations, dynamic workflow):** `creative-master-and-assets.md` (canonical copy under **Template** account — edit there first)

---

## How you reach this page

1. **`/accounts/allaccounts`** → open an **IQ** account (card name does **not** end with **`_Template_Account`**).
2. In the **account** sidebar, click **Creative Masters** (magenta highlight when active).

The **Creative Masters** screen **matches Template accounts** (hero, table, search, filters); only **breadcrumb account name**, **sidebar sibling** (**Campaigns** vs **Templates**), and **row data** differ. First paint after opening an account may be **Dashboard** — use the sidebar to open **Creative Masters** when needed.

---

## URL (pattern)

- **Path shape:** `/apps/accounts/{accountId}/creative-masters`  
- Use env **`baseUrl`** / `getEnvConfig()`; **do not** hard-code hosts or real IDs.

---

## Breadcrumb

- **`All Accounts >> {account name} >> Creative Masters`**

---

## Global chrome (this view)

| Area | UI |
|------|-----|
| **Header** | DaVinci Commerce brand; **Help**; **user profile** (avatar + name); **Work** toggle / menu when shown. |
| **Account sidebar** | **Creative Masters** selected; siblings include **Dashboard**, **Assets**, **Ads**, **Campaigns** (chevron if submenu), **Media Plan**, **Reporting & Analytics** (chevron if submenu), **Downloads**, **Product Documentation** (external icon). |

---

## Main content

### 1. Hero / CTA card (top)

| Element | Description |
|---------|-------------|
| **Visual** | Small hero icon (e.g. inward arrows / creative mark). |
| **Headline** | **I want to build a Collection of Creative Masters** |
| **Body** | Explains using **Creative Design Studio** to generate masters across sizes from one master built with **HTML5**, **Figma**, or **Adobe Photoshop**. |
| **Primary button** | **`+ Create New Collection`** (accent / primary color). |

### 2. Creative Master Collection (list)

| Element | Description |
|---------|-------------|
| **Section title** | **Creative Master Collection** |
| **Search** | Field **Search By Name** + magnifying-glass control. |
| **Filter** | **Filter by Status** dropdown. |
| **Table columns** | **Collection Name** (row expand **+** when collections support expansion), **Date Created** (sort arrows), **Date Modified** (sort arrows), **Status** (e.g. green **PUBLISHED** pill), **Action** (typical: **edit** pencil, **download**, **delete** trash). |
| **Empty state** | Message such as **No Data Available** when there are no rows. |
| **Populated state** | Data rows; **pagination**: page size control (e.g. **Display Collections** with numeric dropdown), page controls, summary text (e.g. **Showing X to Y of Z Collections**). |

---

## Footer (app)

- Links: **About DaVinci Commerce**, **Terms of Use**, **Advertising Guidelines**, **Privacy**, **Contact Us**; copyright line (year range varies by build).

---

## Automation notes

- Assert **breadcrumb** tail **Creative Masters**, **hero headline**, and **Creative Master Collection** table header (or empty state).
- **Account id** in URL comes from navigation — read from URL or from the account you opened, do not embed tenant-specific IDs in shared knowledge.

Last updated: 2026-04-18
