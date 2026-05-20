# BrandStore Studio – Publishing & Launch

## Overview

Publishing a BrandStore connects it to the **ChatGPT App Directory** via **MCP (Model Context Protocol)**. The process involves domain verification and OpenAI's approval workflow.

## Step 6: Ready to Publish

After clicking **"Generate Brandstore"** in Step 5, proceed to **Step 6 (Ready to Publish)**:

1. **Copy the MCP Server URL** — submit this to OpenAI's ChatGPT App Directory
2. **Complete domain verification** using the provided verification token and placement path
3. **Await OpenAI approval** for the ChatGPT App
4. Once approved, **paste the ChatGPT App link** back into the Studio UI
5. A **QR code** is generated for the published BrandStore

## Application Details Summary

Step 6 displays a summary of all configuration:

- Templates selected
- Branding applied
- Data sources connected
- UI Modules configured
- Testing status

## Publishing Constraints

- BrandStore is a **front-end configuration tool** — it does not host the AI model itself; it generates MCP configurations for ChatGPT
- All BrandStores are published **exclusively through OpenAI's ChatGPT App Directory**
- The platform requires **OpenAI's approval process** for app publication
- **Domain verification is mandatory** before publishing

## Post-Publication: What Requires Re-Publishing with OpenAI?

| # | Change Type | Requires Re-publish with OpenAI? |
|---|---|---|
| 1 | Branding & Identity (logo/brand image, button/text color changes) | **NO** *(but requires BrandStore update in Studio UI)* |
| 2 | Age-Gating addition/removal/edits | **NO** *(but requires BrandStore update in Studio UI)* |
| 3 | Tool removal or addition | **YES** |
| 4 | UI Module Configuration (design component changes, primary action changes) | **NO** *(but requires BrandStore update in Studio UI)* |
| 5 | Content Data Source change or addition | **NO** *(but requires BrandStore update in Studio UI)* |

> **Note:** Everything is editable/updatable until the BrandStore's MCP is successfully registered with OpenAI.

Last updated: 2026-04-22
