# User roles and permissions (Commerce People + IQ)

**Commerce Content Studio:** use this when **adding people** (`add-new-person.md`) — **Select Default Role** (multi-select tags). **IQ / account work:** same roles drive menus and actions after users are assigned on accounts.

**Related:** `add-new-person.md` · `all-people.md` · Post-login shells: `platform-knowledge/davinci-commerce-products/login.md`

**Org note:** Which role **labels** appear in the People dropdown is **organization-dependent** (e.g. **API-Role**, **Advertiser**). Always read options from the live UI.

---

## Part 1 — How roles attach

| Concept | Rule |
|---------|------|
| **Default role(s)** | Set at **org** level on **Add New Person** (**Select Default Role**). |
| **Account-level roles** | Can **raise** effective permissions on an account if **higher** than default; **lower** account roles do **not** reduce org default. |
| **Member** | In the org; **no** feature access until given an **account-level** role. |

**People (Commerce shell):** **Add New Person** / full People management → **Admin** (or equivalent) — see `add-new-person.md`, `all-people.md`.

---

## Roles at a glance

| Role | One-line summary |
|------|------------------|
| **Member** | Directory presence only until assigned on **accounts**. |
| **Observer** | **Read-only**: dashboards, previews, view campaign / tag config / creative preview — no edits. |
| **Analyst** | **Reporting**: types, configure reports, detailed / standard metrics. |
| **Campaign Builder** | **Campaigns**: create, edit, delete, clone; preview ads/creatives. |
| **Creative Designer** | **Ads**: create/edit (video, RM, mobile, social, native); **Create new Ad**; preview campaigns. |
| **Trafficker** | **Media plans & tags**: plans (single/bulk), tag variables, trackers, publishers/placements; tag generation. |
| **Admin** | All functional areas **plus** **Accounts** and **People**; org settings. |
| **Support** | Like operators but **cannot** manage **accounts** or **people**. |
| **Clone User** | **Clone** ads & campaigns (Creative Master–related); see matrix for partial ad edit. |
| **API-Role** / **Advertiser** | Org-specific — confirm in UI. |

---

## Permission matrix (IQ-style account)

| Feature | Member | Observer | Analyst | Campaign Builder | Creative Designer | Trafficker | Clone User | Support | Admin |
|---------|--------|----------|---------|------------------|-----------------|------------|------------|---------|-------|
| Preview Ads | | X | | X | X | | X | X | X |
| Preview Campaigns | | X | | X | X | X | X | X | X |
| Create/Edit Reports | | | X | | | | | X | X |
| View Reports | | | X | | | | | X | X |
| View Media Plans | | X | | | | X | | X | X |
| Create/Edit Media Plans | | | | | | X | | X | X |
| Create/Edit Ads | | | | | X | | - | X | X |
| Create/Edit Campaigns | | | | X | | | | X | X |
| Generate Tags | | | | | | X | | X | X |
| Clone Ads/Campaigns | | | | X | | | X | X | X |
| Manage Accounts | | | | | | | | | X |
| Manage People | | | | | | | | | X |
| View Campaign Details | | X | | X | X | X | | X | X |
| Tag Generation (View) | | X | | | | X | | X | X |
| Tag Generation (Create) | | | | | | X | | X | X |
| Delete Campaigns | | | | X | | | | X | X |

**Legend:** **X** = yes · **-** = partial / context-dependent · blank = no.

---

## Role details (defaults & account behavior)

### Member

- No access until assigned to **accounts** with explicit roles.

### Observer

- View ads, campaigns, media plan **info**; **no** edits.
- **Campaigns panel:** View Campaign, Tag Generation (**view** variables), Creative Preview.
- **Ads panel:** preview creatives (Options column).

### Analyst

- **Reporting** in left nav; configure and run reports; **Detailed Report** shortcuts.

### Campaign Builder

- Create/edit campaigns; start new campaign flow.
- **Campaigns panel:** Edit, Creative Preview, Delete, Clone (same or other account).

### Creative Designer

- Create/edit ads; **Create new Ad**; ad types: Video, RM, Mobile, Social, Native.
- **Campaigns:** view / preview.

### Trafficker

- Media plans + tags for assigned campaigns.
- **Campaigns:** View Campaign, Tag Generation (single/bulk) → Media Plans.
- **Media Plans screen:** edit plans (single/bulk), tag variables, third-party trackers, publishers/placements.

### Admin

- Combined capabilities **plus** **Accounts** (list / add) and **People** (list / create).
- Dashboard: Recent Activities, profile, **Organization Settings** (when on classic IQ-style shell — see `platform-knowledge/davinci-commerce-products/login.md` for `/home` vs `/home/dashboard`).

### Support

- Broad help access **without** account or people **management**.

### Clone User

- Clone ads and campaigns; **Create/Edit Ads** may be **partial** (- in matrix).

---

## Dashboard & menus (expectations)

| Role | Expect |
|------|--------|
| **Observer** | Account overview; ads/campaigns **read** actions only. |
| **Analyst** | **Reporting** menu dominant. |
| **Campaign Builder** | Campaign edit/delete/clone affordances. |
| **Creative Designer** | **Create new Ad**; ad previews. |
| **Trafficker** | Tag generation → media plans depth. |
| **Admin** | **Accounts**, **People**, org chrome. |
| **Support** | No Accounts/People admin entries. |

**First screen after login** varies by product — **`platform-knowledge/davinci-commerce-products/login.md`**.

---

## Short workflows (IQ account context)

1. **Observer:** Dashboard → preview ads → campaigns: view / tag view / creative preview.  
2. **Analyst:** Dashboard → Reporting → pick type → configure / view → Detailed Report.  
3. **Campaign Builder:** Dashboard → new or existing campaign → edit / delete / clone.  
4. **Creative Designer:** Dashboard → Create new Ad → unit type / studio → save; preview campaigns.  
5. **Trafficker:** Dashboard → campaign list → Tag Generation → Media Plans → plans, tags, trackers, placements.  
6. **Admin:** Confirm landing (`platform-knowledge/davinci-commerce-products/login.md`) → **Accounts** / **People** / org settings as needed.  
7. **Support:** Same as operators minus account/people CRUD.

---

## Testing considerations (condensed)

1. **Parameterize** by role: e.g. `["Observer","Analyst","Campaign Builder","Creative Designer","Trafficker","Admin","Support","Clone User"]` with `test.each` where useful.  
2. **Navigate** from dashboard (or Commerce `/home`) into **accounts** per role.  
3. **Assert** matrix: Observer read-only; Support no People/Accounts; Member idle without assignment; Clone on clone paths.  
4. **Account override:** higher account role raises access; lower does not shrink org default.  
5. **Menus:** Reporting (Analyst), campaign edits (Builder), ad create (Designer), Media Plans/Tags (Trafficker), Accounts/People (Admin).  
6. **Dashboard panels:** options column matches role.  
7. **Blocked actions:** hidden or graceful error (Observer edit, Support people, etc.).

---

## Automation — People form only

1. Assert **role chips** and **×** to remove.  
2. Read dropdown options from DOM — do not assume full role list.  
3. After save, **Content Studio user** on **All People** — `add-new-person.md`.

---

## Vendor documentation

- [Observer](https://docs.jivox.com/jivox-documentation/the-observer-role) · [Analyst](https://docs.jivox.com/jivox-documentation/the-analyst-role) · [Campaign Builder](https://docs.jivox.com/jivox-documentation/the-campaign-builder-role) · [Creative Designer](https://docs.jivox.com/jivox-documentation/the-creative-designer-role) · [Trafficker](https://docs.jivox.com/jivox-documentation/the-trafficker-role) · [Admin](https://docs.jivox.com/jivox-documentation/the-admin-role) · [Support](https://docs.jivox.com/jivox-documentation/the-support-role) · [Clone User](https://docs.jivox.com/jivox-documentation/the-clone-user-role)

Last updated: 2026-04-18
