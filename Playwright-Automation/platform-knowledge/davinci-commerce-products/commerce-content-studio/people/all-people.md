# Commerce Content Studio — All People

Documentation for **viewing and managing people** in the **Commerce Content Studio** product shell. Parent entry + URL: `../README.md`.

**Scope:** List and quick actions at **`/people/allpeople`**. A second tab (**PARTNER MEMBERSHIP**) shows the same card layout for partner-scoped membership; labels and some card actions can differ slightly by tab or release.

---

## URL

- **Path:** `/people/allpeople` (authenticated app origin from env — no hard-coded hosts).

---

## How you reach this page

1. **`/home`** → **Commerce Content Studio** → **Get Started** → use sidebar **People**, **or**
2. While already in the Content Studio shell, click sidebar **People** (icon or label).

---

## Header / product chrome

- **Brand:** DaVinci Commerce (or stylized mark).
- **Page title (typical):** **People**.
- **Tabs (main content):**
  - **PEOPLE** — default; org users / team directory style list.
  - **PARTNER MEMBERSHIP** — partner membership view (same card grid pattern; heading may emphasize partner context).
- **Primary action:** **Add New Person** → create flow (`add-new-person.md`, path `/people/newperson`). **Roles** for that form: `user-roles-and-permissions.md`.
- **Utilities (when shown):** maintenance/status, **Help**, **user profile** (avatar, name, menu).

---

## Left sidebar (Content Studio)

Typical nav; **People** is active on this page (same rail as **All Accounts** — see `accounts/all-accounts.md` for full item order).

---

## Search and filters

- **Search:** Field such as **Search for People**; submit with the **magnifying-glass** control (primary-colored button at the end of the field).
- **Filter:** Some builds show a **filter** control beside the search area (icon or dropdown) — use what your build exposes.

---

## People cards (grid)

Each **card** is one person:

| Area | Content |
|------|---------|
| **Title row** | Person **name** (often primary/accent color). **Initials** badge (circle, top-right). |
| **Counts** | **N Account** / **N Organization** (singular label when count is 1). |
| **Organization** | Line such as **Organization:** followed by the org display name. |
| **Created** | **Created on** plus a full date (weekday month day, year). |
| **Actions** | Icon row at bottom-right (see below). |

When there are many people, the list may use **pagination** (page size and control labels vary by release).

---

## Quick actions on a card (by tab / build)

Actions are **icon-only**; exact set can depend on tab and permissions.

- **PEOPLE** tab (typical): **delete** (trash), **edit** (pencil), **device / mobile** (where enabled), **duplicate / clone**, **access or keys** (key icon — password or access-related flow).
- **PARTNER MEMBERSHIP** tab (typical): **delete**, **edit**, **duplicate**, **open detail** (e.g. square with arrow — profile or detail surface).

Non-admin roles may hide some actions entirely.

---

## Related route: Generate API Key

- **Path:** `/people/generatekey` (same shell).
- **Purpose:** Flow to generate or manage **API keys** for people/integration use (follow in-product labels; vendor docs: Generate API Key at https://docs.jivox.com/jivox-documentation/generate-api-key).

**Paths only** — use environment `baseUrl` / `getEnvConfig()`; do not hard-code hosts.

Last updated: 2026-04-17
