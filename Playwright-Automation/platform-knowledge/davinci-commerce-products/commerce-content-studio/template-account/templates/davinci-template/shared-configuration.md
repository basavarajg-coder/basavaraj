# DaVinci templates — shared configuration

Configuration and UI patterns that are **the same for every variant** of **Build a DaVinci Template** (same list entry card, same `/templates/new` style journey: **Select Ad**, product selection method, **Template Details**, **Review**, save). **Channel-specific** steps (e.g. Criteo, Walmart) are documented separately when you add those flows.

**Does not apply** to **Build a Commerce Marketing campaign** — that path uses a **different** flow; see `../commerce-marketing-campaign/index.md`.

**Detail walkthrough:** `build-davinci-template.md` · **Hub:** `../index.md`

**Paths only** — `/apps/accounts/{accountId}/templates` · `getEnvConfig()`.

---

## 1. Reach the Templates area (then pick DaVinci)

1. Open the org **Template** account from **All Accounts** (`../../../accounts/all-accounts.md`).
2. Sidebar **Templates** (under **Ads**).
3. Land on **Templates** list: `/apps/accounts/{accountId}/templates`.
4. Start **Build a DaVinci Template** (top card) — not the Commerce Marketing campaign card.

---

## 2. Templates list (chrome before DaVinci flow)

| Element | Notes |
|---------|--------|
| **Tabs** | Typical: **DaVinci Templates** vs **DCO Campaigns** (or equivalent) — match labels in UI. |
| **Search** | Filter templates by name (magnifying-glass control). |
| **Table** | Columns often include **Template Name** (sortable), **Product Selection Method**, **Date Created** / **Modified**, **Status**, **Action** (edit, copy, view, delete, duplicate — icons vary). |
| **Entry cards** | **Build a DaVinci Template** (this doc + `build-davinci-template.md`) vs **Commerce Marketing campaign** (separate — `../commerce-marketing-campaign/index.md`). |

---

## 3. Select Ad modal (DaVinci pattern)

Used when the DaVinci template flow requires picking an **existing ad**.

| Area | UI |
|------|-----|
| **Title** | **Select Ad** · **X** to close. |
| **Toolbar** | **Display** `{n}` (page size) · **Search Ads** field. |
| **Table** | **Radio** per row · **Ad Name** (sortable) · **Date Created** / **Date Modified** (sortable). |
| **Footer** | **Showing X to Y of Z Ads** · pagination `‹ 1 2 … ›`. |

**Behavior:** Search filters the table; one radio selected; confirm with **Ok** (or equivalent) when shown. Changing ad after configuration may trigger **Change Template Ad** warning (triangle, message that configuration may be lost) — **Cancel** keeps previous ad, **Ok** accepts change.

---

## 4. Product selection method (DaVinci)

Two modes (dropdown / radio style — match UI):

| Mode | Meaning |
|------|---------|
| **Fixed Product Selection** | Products chosen **manually** during DaVinci activation. Often **default**. |
| **Dynamic Product Selection** | Logic-driven product fill; **DecisionGraph** / **Edit Campaign** configuration required per product messaging. |

**Confirmation modal:** After **Update** in the configuration block, a **Product Selection Method** modal appears — title **Product Selection Method**, info icon, body states the template will use the **chosen method name** (shown bold in copy) and asks to **Proceed** — **Proceed** (primary) / **Cancel** (dark) / **X**. **Proceed** unlocks the next accordion/section (e.g. **Template Details**).

---

## 5. Asset source mapping rule (DaVinci validation)

**On save (or equivalent validate step):** if the **selected ad** has **different asset sources mapped per ad unit**, the platform blocks completion.

- **Message (typical):** *The asset source mapping is different among the ad units present within the selected ad. Please map the same asset sources across all ad units.*
- **After Ok:** user stays / returns to **Template Configuration** with fields preserved; fix ad or pick another ad.

---

## 6. Template Details — validation (DaVinci)

When **Update** is clicked in **Template Details**, required fields are checked.

| Rule | Detail |
|------|--------|
| **Required** | Usually **Template Name**, **Template Category**, **Retailer**, **Inventory Type**, **Creative Style**, **Click-Through URL** (all marked `*`) — confirm labels in UI. |
| **Optional** | **Template Description** / synopsis (unless build treats as required). |
| **Errors** | Red **banner** top of content with warning icon; **first** missing field in vertical order may be reported first; dismiss **X**; **Review** section does not open until valid. |
| **Read-only inherited** | **Selected Ad(s)**, **Ad Format**, **Ad Sizes** — filled from the ad, not editable. |

---

## 7. Review + save (DaVinci pattern)

| Step | Behavior |
|------|----------|
| **Review section** | Summary: name, tags, format, retailer, product-info source, **Template Type**, description, **element ↔ column** table, dimensions, creative preview. **Show required fields** may expand system rows (e.g. Reporting Key, Creative Group, Creative Name). |
| **Save Template** | Disabled until required steps complete; primary accent when enabled. |
| **After save** | Redirect to **Templates** list; assert row appears (toast may be absent — assert **list**). |

---

## 8. Footer / global

- App footer links (**About**, **Terms**, **Privacy**, **Contact**, copyright).
- Header: **Home**, **Help**, profile / **Work** when shown.

---

## Not in this file

- **Build a Commerce Marketing campaign** — different UI/workflow → `../commerce-marketing-campaign/index.md`.
- **Criteo**, **Walmart**, and other **retailer-specific** DaVinci add-ons → future docs under `davinci-template/` or product folders.

Last updated: 2026-04-18
