# Login & post-authentication entry

**Canonical doc (DaVinci Commerce products):** **Login UI**, **URLs**, **session confirmation modal**, **first screen after sign-in**, **server-side session behavior**, and **how login-related tests should run** (sequential vs parallel, credentials). Prefer **one edit here**; other platform-knowledge files should **link** here. Shared by **Commerce Content Studio**, **Commerce Media Campaign Manager**, **BrandStore Studio**, and related DaVinci Commerce entry flows.

**Related (not duplicated here):** Account tiles and sidebar flows → `platform-knowledge/features/account-navigation.md`, `platform-knowledge/features/application-overview.md`. High-level index → `platform-knowledge/workflows/user-authentication-workflow.md`.

---

## URLs (automation and docs)

- **Do not** hard-code hosts, tenants, or full URLs in feature files, tests, or this knowledge. Use **`getEnvConfig()`** / environment modules under `config/environments/<env>.ts`.
- **Login entry:** Use the environment’s **`loginUrl`** (or equivalent) — typically **`{appOrigin}/login.html`**. Exact value is per environment.
- **Authenticated routes** (paths only, after successful login — same origin as app):
  - **`/home`** — DaVinci Commerce **module portal** (common first paint for **admin-level DaVinci** entry).
  - **`/home/dashboard`** — **classic Jivox IQ primary dashboard** (common for **non-admin** or legacy flows).
  - **`/retailmedia/advertisers`** — **Commerce Media Campaign Manager** accounts / **advertisers** hub. Often the **first** paint for **retail-admin**-style users (skips **`/home`**). **Admin** or **admin + retail-admin** usually hit **`/home`** first, then open this product from the three-card portal. See **`platform-knowledge/davinci-commerce-products/commerce-media-campaign-manager/README.md`**.
- Redirects are often **multi-step** (leave login document → intermediate → final). **Always** wait for the URL your **credential set** is expected to reach, not a single global URL.

---

## Login page — UI

Observed structure used by automation (`pages/auth/LoginPage.ts`):

| Area | Notes |
|------|--------|
| Welcome | Heading **Welcome. Sign In** |
| Email | Input identified in page objects as `#loginEmail` |
| Password | Textbox with accessible name **Password** |
| Submit | Primary sign-in control (`#btnSignIn` in page objects) |
| Forgot password | Link **Forgot your password?** |
| Inline errors | Error container referenced as `#loginErrMsg` when login fails |

---

## Session confirmation modal (existing session)

- **When:** After choosing **Sign In**, if the same credential set already has an active session elsewhere.
- **Heading:** **Confirm your session**
- **Message:** **You have an existing session. Please confirm your action to proceed.**
- **Actions:**
  - **Cancel** — closes modal; login does not continue.
  - **Terminate the other session and Login** — ends the other session and continues login.
- **Automation:** Modal must be handled before asserting post-login navigation. Prefer `getByRole('button', { name: /terminate.*other.*session.*login/i })` with short timeout (e.g. ~5s); page object may expose `#sessionModal` / `#btnForceIn` — align with current DOM when healing.

**Example (after Sign In click):**

```typescript
await loginPage.clickSignIn();
const terminateButton = page.getByRole("button", {
  name: /terminate.*other.*session.*login/i,
});
const isVisible = await terminateButton.isVisible({ timeout: 5000 });
if (isVisible) {
  await terminateButton.click();
  await page.waitForTimeout(2000);
}
```

**Fallback button locators (if needed):** `getByRole('button', { name: /terminate.*session/i })`, or scoped `button:has-text("Terminate")`.

---

## Server-side session & test execution

- **Server-side sessions:** One **active session per credential set**. Same credentials in two browsers → conflict and/or **session confirmation modal** (above).
- **Sequential (required for login):** Suites that **sign in** or change session state → `test.describe.configure({ mode: 'serial' })`, single worker, tags such as **`@sequential`** + **`@login`**. Use primary **`credentials`** from environment config.
- **Parallel (no login):** Assertion-only / read-only tests that **never** authenticate may use **`@parallel`** + **`@assertion`** (or equivalent) with `mode: 'parallel'`.
- **Credential pools:** Only if you **must** run multiple workers that each log in — ensure **one unique account per worker** (`credentialsPool.length` ≥ workers). **Avoid** `workerIndex % pool.length` when it can assign the **same** credential to two workers.
- **CI:** Filter suites by tags (e.g. Playwright `--grep`) so serial login jobs do not fan out across conflicting workers.

---

## Post-login: first authenticated screen

### DaVinci Commerce module portal — `/home`

**Typical for admin-level DaVinci Commerce entry** (not the classic IQ dashboard as first paint).

- **Header:** Brand mark; optional **maintenance / status** message; **Help**; **profile** (avatar, name, menu); **Work** toggle when shown.
- **Main:** **DaVinci COMMERCE** branding; **Welcome, {displayName}**; copy inviting user to choose a platform.
- **Three cards (left → right):**
  1. **Commerce Content Studio** — **Get Started** (enabled when offered) → **All Accounts** at **`/accounts/allaccounts`**. Summary: `platform-knowledge/davinci-commerce-products/commerce-content-studio/README.md`; UI detail: `platform-knowledge/davinci-commerce-products/commerce-content-studio/accounts/all-accounts.md`.
  2. **Commerce Media Campaign Manager** — **Get Started** (enabled when offered). **Landing varies by access** (retail-admin may skip this screen — see product README). Product folder: `platform-knowledge/davinci-commerce-products/commerce-media-campaign-manager/`.
  3. **BrandStore Studio** — **Get Started** may be **muted/disabled** if unavailable for the tenant. Product folder: `platform-knowledge/davinci-commerce-products/brandstore-studio/`.
- **Product index:** `platform-knowledge/davinci-commerce-products/README.md`.
- **Automation hint:** Prefer roles/text; root may include `body#mainDiv` — avoid brittle reliance on that id alone.

### Classic primary dashboard — `/home/dashboard`

**Typical for non-admin / classic IQ flows**, and in **current DaVinci Commerce** builds this path often shows the **Commerce shell Dashboard** (not only legacy IQ).

- **DaVinci Commerce (Commerce Content Studio chrome):** **Recent Activities**, **Settings** (user card), **Organization Settings** (org card), and the **Commerce** left rail (Dashboard, Accounts, People, …). **Canonical UI detail:** `platform-knowledge/davinci-commerce-products/commerce-content-studio/dashboard/home-dashboard.md`.
- **Legacy / alternate:** Older tenants may differ; still expect **Recent Activities**-style feed and **Accounts** (or equivalent) in nav when a classic layout is shown.

### Obsolete assumption (do not document elsewhere)

Do **not** assume every user always lands on **`/home/dashboard`** immediately after login. **Verify** `/home` vs `/home/dashboard` (or other) per role and environment.

---

## Login failures (high level)

- Invalid credentials → error messaging (see inline error region above).
- Account locked / policy blocks → product-specific messaging.
- Network / 5xx → standard retry and diagnostics outside this doc.

---

## Quick test checklist (happy path)

1. Open **`loginUrl`** from env.
2. Fill email and password; click **Sign In**.
3. If session modal appears → **Terminate the other session and Login**; wait for it to close.
4. Wait until URL stabilizes on **expected** route (`/home` or `/home/dashboard`, etc.).
5. Assert UI for that route (portal cards vs dashboard widgets).

---

Last updated: 2026-04-18 (CMCM `/retailmedia/advertisers` vs `/home` landing)
