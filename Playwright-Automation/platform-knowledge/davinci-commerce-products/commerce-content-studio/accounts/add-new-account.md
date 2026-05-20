# Commerce Content Studio — Add New Account

Create-account flow in the **Commerce Content Studio** / DaVinci Commerce shell. **Admin** (or equivalent) only.

---

## URL

- **Path:** `/accounts/newaccount` (same app origin as session; use env `baseUrl` / `getEnvConfig()`).

---

## Access

- **All Accounts** (`/accounts/allaccounts`): click **Add New Account** (header), **or**
- Sidebar **Accounts** area → entry that opens this form (when exposed).

---

## Page chrome

- **Header:** DaVinci Commerce branding; optional **maintenance** banner; **Help**; **user profile**.
- **Left rail:** Often **icon-only** sidebar with **Accounts** (or org/accounts icon) **active**; other icons lead to Dashboard, campaigns/workflow, content, **People**, keys, settings, reporting, etc. (labels vary by build).

---

## Form (current UI)

Card-style form, often **two columns** (left: name, org, labels, brand data; right: logo, brand, prefix). Top of form may show **\*Required Information** (or similar) indicating mandatory fields.

### 1. Select account type (required)

| Option | Control |
|--------|---------|
| **Content Studio** | Radio |
| **Campaign Manager** | Radio |
| **?** | Question-mark / tooltip next to each type for help |

The form **changes by type**. Only fields relevant to the selected type are shown.

---

### When **Content Studio** is selected

- **Account name** * — text (often with leading icon).
- **Account logo** — **Choose File** upload (optional per policy).
- **Search Organization** * — React Select–style searchable dropdown.
- **Search Brand** * — searchable dropdown.
- **Search Labels** — optional.
- **Select Prefix** — optional; may have info icon.
- **Search and Select Brand Data** — optional.

**Footer:** **Cancel** | **+ Add Account** (submit).

---

### When **Campaign Manager** is selected

Typical fields (may vary by release):

- **Advertiser Account Name** * — text (person icon in field).
- **Select Retailer** * — dropdown / searchable select (placeholder e.g. “Select Retailer”).
- **Link GCM Advertiser Account** — toggle (on/off).

**Footer:** **Cancel** | **+ Add DaVinci Account** (or equivalent primary submit label for this branch).

---

### Where the account appears after save

| Account type selected | Where it is listed |
|----------------------|-------------------|
| **Content Studio** | **Commerce Content Studio** → **All Accounts** (`/accounts/allaccounts`) — **All** / **Recently Accessed**. |
| **Campaign Manager** | **Not** on Content Studio **All Accounts**. Shown in **Commerce Media Campaign Manager** (open that product from **`/home`**; listing UI TBD — see `commerce-media-campaign-manager/README.md`). |

---

## Validation & feedback

- **Required fields** depend on type: **Content Studio** → name, organization, brand (typical); **Campaign Manager** → advertiser name, retailer (typical). Confirm in UI for your build.
- **Success:** Expect confirmation such as **Account created Successfully** (exact copy may vary). User may be returned to **All Accounts** or navigate there manually.
- **Errors:** Inline or toast for missing required fields, failed API, duplicates, or permission denied.

---

## Other / legacy IQ flows

Older docs may describe additional **Jivox IQ / DaVinci** variants. If labels differ slightly from the **Campaign Manager** branch above, align automation with the live form for your environment.

---

## Automation notes — React Select

Search fields (**Organization**, **Brand**, **Labels**, **Brand Data**, **Retailer** on Campaign Manager branch, etc.) commonly use **React Select**:

- Prefer **label-scoped** locators and helpers (e.g. `selectFromReactSelectByLabel` patterns on `BasePage` where the framework provides them).
- See `platform-knowledge/ui-patterns/react-select-dropdowns.md` for locator priority.

---

## External docs

- [Add New Account](https://docs.jivox.com/jivox-documentation/add-new-account)  
- [Adding a new account](https://docs.jivox.com/jivox-documentation/adding-a-new-account)

---

## Testing (condensed)

| Area | Ideas |
|------|--------|
| Types | Content Studio vs Campaign Manager; required field sets |
| Required | Empty name / org / brand blocked |
| Optional | Logo, labels, prefix, brand data combinations |
| React Select | Open, search, pick, clear |
| Access | Non-admin cannot create |
| After create | **Content Studio** → verify on **`all-accounts.md`** list; **Campaign Manager** → verify in **Campaign Manager** product, not Content Studio **All Accounts** |

---

## Related

- **All Accounts (Content Studio only):** `all-accounts.md`
- **Campaign Manager accounts (listing TBD):** `../../commerce-media-campaign-manager/README.md`
- **Product parent:** `../README.md`

Last updated: 2026-04-18
