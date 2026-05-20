# Template account — Templates (hub)

**Scope:** **Templates** in the **Template** account (sidebar item under **Ads**). Templates created here feed **retail / commerce campaigns** in **Commerce Media Campaign Manager** and related flows — see `../../commerce-media-campaign-manager/README.md`.

**Index:** `../index.md` · **Accounts / org Template:** `../../accounts/all-accounts.md`

---

## URL patterns (paths only)

| Surface | Path shape |
|---------|------------|
| **Templates list** | `/apps/accounts/{accountId}/templates` |
| **New template (per type)** | `/apps/accounts/{accountId}/templates/new` (query or step may distinguish type — follow live URL) |

Use **`baseUrl` / `getEnvConfig()`**; do not hard-code hosts or ids.

---

## Two ways to start a template (list page)

From the **Templates** list, two top cards (labels may vary slightly by build):

| Card | Purpose | Doc |
|------|---------|-----|
| **Build a DaVinci Template** | From an **existing ad**, add to the **DaVinci Commerce** template library for commerce media campaigns. | `davinci-template/build-davinci-template.md` |
| **Build a Commerce Marketing campaign** (name may read e.g. IQ DCO / campaign builder in older builds) | **Different** creation flow from DaVinci templates — not covered by DaVinci shared config. | `commerce-marketing-campaign/index.md` (**TBD**) |

**DaVinci templates only:** steps shared across **all DaVinci template variants** (before Criteo/Walmart-type add-ons) live in **`davinci-template/shared-configuration.md`**, with screen-by-screen detail in **`davinci-template/build-davinci-template.md`**.

---

## Doc layout

```
templates/
  index.md                              ← this hub
  davinci-template/
    shared-configuration.md             ← shared across DaVinci template variants only
    build-davinci-template.md           ← Build a DaVinci Template UI
  commerce-marketing-campaign/
    index.md                            ← Commerce Marketing campaign flow (separate from DaVinci)
```

**Legacy long workflow (being superseded):** `platform-knowledge/workflows/template-creation-workflow.md` — prefer this tree for Commerce Content Studio.

Last updated: 2026-04-18
