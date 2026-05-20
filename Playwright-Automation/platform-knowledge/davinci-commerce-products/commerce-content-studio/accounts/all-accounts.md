# Commerce Content Studio — All Accounts

Documentation for **viewing and managing accounts** in the **Commerce Content Studio** product shell. Parent entry + URL: `../README.md`.

**Scope:** This **All Accounts** page (`/accounts/allaccounts` in the Content Studio shell) lists **Content Studio** accounts. Accounts created as **Campaign Manager** type are **not** shown here — they are listed in the **Commerce Media Campaign Manager** product (see `platform-knowledge/davinci-commerce-products/commerce-media-campaign-manager/README.md`; full UI TBD).

---

## URL

- **Path:** `/accounts/allaccounts` (authenticated app origin from env — no hard-coded hosts).

---

## How you reach this page

1. **`/home`** → **Commerce Content Studio** → **Get Started** → lands here, **or**
2. Sidebar **Accounts** while already in the Content Studio shell.

---

## Header / product chrome

- **Brand:** DaVinci COMMERCE (or stylized mark).
- **Page title (typical):** **Accounts: Commerce Content Studio** (or equivalent — ties the list to this product).
- **Primary action:** **Add New Account** → opens create flow (`add-new-account.md`, path `/accounts/newaccount`).
- **Utilities (when shown):** maintenance/status, **Help**, **user profile** (avatar, name, menu).

---

## Left sidebar (Content Studio)

Typical **labeled** nav (when expanded); **Accounts** is active on this page:

| Order | Item |
|-------|------|
| 1 | Dashboard |
| 2 | **Accounts** (current) |
| 3 | Partner Organization |
| 4 | Brand Safety and Measurement |
| 5 | People |
| 6 | Api Key |
| 7 | Tracking (submenu affordance) |
| 8 | Labels |
| 9 | Prefix |
| 10 | Product Documentation (often external link) |

*(Some builds may use an **icon-only** rail; same destinations.)*

---

## Main area — list & filters

### Toolbar

- **Search:** field with placeholder such as **Search by Account Name** (with search icon).
- **Filter By:** (label) **Brand Name** — dropdown (e.g. **Select Brand**).
- **Organization Name** — dropdown (e.g. **Select Organization**).
- **Show Deleted Accounts** toggle (off by default).

### Account groups & cards

The list is split into sections, for example:

| Section | Role |
|---------|------|
| **Recently Accessed** | Horizontal row of cards for accounts you opened recently (often includes **newly created** accounts once the flow returns here or after first visit). |
| **All** | Broader list of **every Content Studio account** you can access under current filters — **new accounts created as “Content Studio” on Add New Account appear here** once creation succeeds (and in **Recently Accessed** when applicable). |

**Expectation:** After **Add New Account** with type **Content Studio** and a successful save, that account **must be visible** on **All Accounts** — search/filter as needed, and check **Recently Accessed** and **All** if you do not see it immediately.

**Do not expect** accounts created as **Campaign Manager** on the same Add New Account form to appear on this page — use the **Commerce Media Campaign Manager** entry from **`/home`** and its account list (documented later under that product folder).

---

### IQ accounts vs Template accounts (on this list)

On **All Accounts**, **IQ** and **Template** accounts use the **same card layout** (name, organization, created date, same quick actions).

**Template account name on this page:** The Template account’s **display name always ends with the suffix** **`_Template_Account`**. Narrow cards may **truncate** the visible title — if the suffix is cut off, hover for the full name or confirm by opening the account (sidebar check below).

| Rule | Detail |
|------|--------|
| **IQ account** | Standard account used for campaigns and day-to-day IQ-style work. On **All Accounts**, the card name **does not** end with **`_Template_Account`**. |
| **Template account** | Org account used to host **templates** and shared creative structure. **Each organization has only one** Template account; **name ends with `_Template_Account`**. |

**How to tell IQ vs Template (inside the account):** Inside the **account** workspace, look at the **left sidebar** (account-scoped nav — not the Commerce org rail). Find **Ads**, then the item **directly below** it:

| Below **Ads** you see | Account type |
|----------------------|--------------|
| **Campaigns** | **IQ account** |
| **Templates** (often with a submenu chevron) | **Template account** |

Other sibling items (e.g. **Creative Masters**, **Media Plan**, **Reporting & Analytics**) are shared patterns; the **Campaigns vs Templates** split under **Ads** is the discriminator when you need behavior-level certainty (e.g. after navigation or if the card title is truncated).

---

- **Cards** usually show: account name, **Organization:** line, **Created on** date; **accent** strip (e.g. magenta) on top.
- **Card actions** (typical; varies by role and state):

| Icon / action | Purpose |
|---------------|---------|
| Heart | Favourite |
| Trash | Delete account (where permitted) |
| Pencil | Edit account |
| Person + | Add / manage people on the account |
| Copy / duplicate | Clone account (when shown) |
| ⋮ / overflow | More options (when shown) |

Additional options may appear per role and account state.

---

## Who can do what (Admin)

Only users with **Admin** (or equivalent) can:

- Use **Add New Account**
- Add or invite users on an account
- Change account-level permissions (where the UI exposes it)

Non-admin users see a reduced set of actions.

---

## Permissions (conceptual)

1. **Inherited:** Users in the chosen **organization** often inherit org roles on new accounts unless policy says otherwise.
2. **Explicit:** Admins can assign users (including across org boundaries where allowed) with explicit roles; explicit grants can extend beyond inheritance.
3. **Edit permissions:** Usually via account **edit** / **Permissions** style surfaces (not on the card grid alone) — follow product navigation after opening an account.

---

## External product docs (Jivox)

- [All Accounts](https://docs.jivox.com/jivox-documentation/all-accounts)  
- [Managing Accounts](https://docs.jivox.com/jivox-documentation/managing-accounts)

---

## Related in this repo

- **Create account form:** `add-new-account.md`
- **Campaign Manager accounts (not listed here):** `../../commerce-media-campaign-manager/README.md`
- **`/home` chooser:** `platform-knowledge/davinci-commerce-products/login.md`
- Classic IQ navigation patterns: `platform-knowledge/features/account-navigation.md`
- **People (org level):** `../people/all-people.md`
- **IQ account workspace (per-section docs):** `../iq-account/index.md`
- **Template account workspace (per-section docs):** `../template-account/index.md`

---

## Testing (condensed)

| Area | Ideas |
|------|--------|
| Create → list | **Content Studio** create → appears on this **All Accounts** page; **Campaign Manager** create → **not** here; verify in Campaign Manager product |
| Filters | Search by name; brand + org dropdowns; deleted toggle |
| Cards | Favourite, delete, edit, add user, duplicate/overflow when shown; permission limits for non-admin |
| IQ vs Template | Card name ends with **`_Template_Account`** → Template; else IQ on list; confirm: under **Ads** → **Campaigns** = IQ, **Templates** = Template; one Template per org |
| Permissions | Inherited vs explicit where applicable |
| Admin | Add account visible; restricted users blocked |

Last updated: 2026-04-18
