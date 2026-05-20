# BrandStore Studio – Knowledge & Data

## Overview

Content sources are configured per tool in **Step 5 (Knowledge & Data)** of the BrandStore Creation Wizard. Data can be **shared across tools** and supports **country/region-level mapping**.

## Supported Source Types

| Source Type | Description |
|---|---|
| **Manual Upload** | Upload CSV file directly |
| **S3 Location** | AWS S3 bucket with credential configuration (requires valid AWS access + secret keys) |
| **Google Sheet** | Shared spreadsheet — must be shared with `feeds@davincicommerce.ai` |
| **MCP Endpoint** | Push-based endpoint with auto-generated URL and access token (read-only) |

## Data Constraints

- Manual uploads support **CSV format only**
- Data feed links must be **S3 locations or Google Sheets** — other URL types are not supported
- Google Sheets must be **shared with `feeds@davincicommerce.ai`** for access
- S3 connections require **valid AWS access and secret keys**
- MCP endpoints are **auto-generated and read-only**

## Schema Templates

- A **schema template** is available for download per tool
- Schemas define the expected data structure for each content type

## Configuring a Data Source (Step-by-Step)

1. In the **Knowledge & Data** section, each data type appears as a row
2. Choose a **content/data type** for the tools
3. Select a **source type** (Manual Upload, S3, Google Sheet, or MCP)
4. Configure the source (upload file, paste link, or use generated MCP endpoint)
5. Optionally add **country-language specific** content sources
6. Run **validation** to check content sufficiency against configured tool features

## Generating the BrandStore

After configuring all data sources:

- Click **"Generate Brandstore"** in Step 5 to process all configurations
- This must be completed before proceeding to the Publish step

Last updated: 2026-04-22
