# Commerce Content Studio — Dashboard (`/home/dashboard`)

Org-level **Dashboard** inside the **DaVinci Commerce** / **Commerce Content Studio** app chrome. **Paths only** — use `baseUrl` / `getEnvConfig()`; do not hard-code hosts. **When this route appears** vs the module portal **`/home`** depends on role and environment — see `platform-knowledge/davinci-commerce-products/login.md`.

---

## URL

- **Path:** `/home/dashboard`

---

## How you reach this page

- **Sidebar:** Click **Dashboard** while already in the Commerce shell, **or**
- **Post-login:** URL may open here directly for some credential sets (verify per env — `platform-knowledge/davinci-commerce-products/login.md`).

---

## Top header (global)

| Area | UI |
|------|-----|
| **Brand** | DaVinci Commerce (or stylized mark), top-left. |
| **Status** | Optional banner (e.g. maintenance / system message with icon). |
| **Help** | **Help** control (e.g. question mark). |
| **Profile** | Avatar (often initials), **display name**, opens account menu when clicked. |

---

## Main page title

- Large heading: **Dashboard** (top of the primary content column).

---

## Left navigation (Commerce shell)

**Labeled** sidebar (dark background); **Dashboard** is active (magenta / primary highlight). Typical order (same rail as **All Accounts** — `../accounts/all-accounts.md`):

| # | Item | Notes |
|---|------|--------|
| 1 | **Dashboard** | Current page. |
| 2 | Accounts | |
| 3 | Partner Organization | |
| 4 | Brand Safety and Measurement | |
| 5 | People | |
| 6 | Api Key | |
| 7 | Tracking | Chevron / submenu affordance when sub-routes exist. |
| 8 | Labels | |
| 9 | Prefix | |
| 10 | Product Documentation | Often **external** link icon. |

Some builds use a **narrow icon-only** rail; destinations match the labeled list.

---

## Main layout (two-column)

### Left column — **Recent Activities**

| Element | Description |
|---------|-------------|
| **Section title** | **Recent Activities**. |
| **Scope control** | **My Actions** (or similar) **dropdown** — filters whose activities are listed. |
| **Feed** | Vertical list of events. Each row typically includes: **accent bullet or dot**, **actor name** (link or emphasis color), **action sentence** (e.g. signed in, entity created/modified), **relative or absolute time** (e.g. “Today 4:12 PM”), and sometimes a **secondary line** repeating the actor or context. |

---

### Right column — stacked cards

#### 1. **Settings** (user / platform context)

| Element | Description |
|---------|-------------|
| **Card header** | **Settings** + **edit** (pencil) icon — opens personal / profile edit where implemented. |
| **Product strip** | Small **DaVinci Commerce** (or product) branding. |
| **Context line** | Current **platform instance** or **org display name** (tenant label). |
| **Name** | Signed-in user’s display name. |
| **Email** | User’s email on file. |
| **Account Role** | One or more roles (e.g. comma-separated or wrapped list: Member, Admin, Advertiser, Observer, etc. — exact strings depend on org). |

#### 2. **Organization Settings**

| Element | Description |
|---------|-------------|
| **Card header** | **Organization Settings** + **edit** (pencil) — opens org profile edit when implemented. |
| **Organization Name** | |
| **Website** | |
| **Office Phone** / **Mobile Phone** | When captured. |
| **Email** | Org contact email. |
| **Created on** | Org creation date (format depends on locale/build; verify displayed value in QA). |

---

## Automation notes

- Assert **URL** + **Dashboard** heading + at least one of **Recent Activities** / **Settings** / **Organization Settings** rather than fragile full feed text.
- **Sidebar:** Prefer **getByRole('link', { name: /…/i })** or stable test ids if your page objects define them.

---

## Related docs

- **All Accounts** (next common destination): `../accounts/all-accounts.md`
- **Login & first route:** `platform-knowledge/davinci-commerce-products/login.md`

Last updated: 2026-04-17
