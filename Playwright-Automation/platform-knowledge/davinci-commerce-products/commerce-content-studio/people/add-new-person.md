# Commerce Content Studio — Add New Person

Create-person flow in the **Commerce Content Studio** / DaVinci Commerce shell. **Admin** (or equivalent) only.

---

## URL

- **Path:** `/people/newperson` (same app origin as session; use env `baseUrl` / `getEnvConfig()`).

---

## Access

- **All People** (`/people/allpeople`): click **Add New Person** (header), **or**
- Sidebar **People** → control that opens this form (when exposed).

---

## Page chrome

- **Header:** DaVinci Commerce branding; optional **maintenance** banner; **Help**; **user profile**.
- **Left rail:** **People** active; other items match Content Studio shell (see `accounts/all-accounts.md`).

---

## Form (current UI)

### 1. Select user type (required)

| Option | Control |
|--------|---------|
| **Content Studio user** | Radio (often default). |
| **Campaign Manager Advertiser** | Radio. |
| **?** | Information icon next to options for in-product help. |

---

### Required fields (both types)

- **Email Address** * — text (email icon).
- **First Name** * / **Last Name** * — text (often two columns; person icon).
- **Search Organization** * — searchable dropdown (React Select–style).
- **Select Default Role** * — **multi-select**: chosen roles appear as **removable tags** (chip with “×”). Dropdown lists roles available to your org (examples seen in UI: **API-Role**, **Admin**, **Advertiser**, **Analyst**, **Campaign Builder**, **Observer**). Other builds may add roles (e.g. Creative Designer, Trafficker) — confirm in UI. **What each role means:** `user-roles-and-permissions.md` (this folder).

---

### Optional

- **Optional** section header; fields such as **Title** (business-card style icon).
- Some builds may offer an optional **profile image** — follow the live form.

**Footer:** **Cancel** | **Add Person** (or equivalent primary submit label).

---

### Where the person appears after save

| User type selected | Where they show up |
|--------------------|--------------------|
| **Content Studio user** | **Commerce Content Studio** → **People** tab on **All People** (`/people/allpeople`), subject to filters and pagination. |
| **Campaign Manager Advertiser** | Primarily for **Commerce Media Campaign Manager** / advertiser workflows — may not behave like a standard “Content Studio” row on **PEOPLE**; confirm in your build (see `platform-knowledge/davinci-commerce-products/commerce-media-campaign-manager/README.md`). |

---

## Validation & feedback

- **Required markers** (*): email, names, organization, at least one default role (typical).
- **Email:** Must be valid format; duplicate-user rules depend on backend (error toast or inline message).
- **Organization / role:** Searchable selects; typing filters options (`ui-patterns/react-select-dropdowns.md` if present).
- **Success:** Often returns to **All People** or shows confirmation; URL may change from `/people/newperson`.

---

## External product docs (optional)

- Managing people (vendor): https://docs.jivox.com/jivox-documentation/managing-people

**Paths only** — use environment `baseUrl` / `getEnvConfig()`; do not hard-code hosts.

Last updated: 2026-04-17
