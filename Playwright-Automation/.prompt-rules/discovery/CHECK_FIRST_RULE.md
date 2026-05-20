# Check Existing Locators First - Critical Rule

## Overview

This document explains the critical rule: **CHECK EXISTING LOCATORS FIRST - DO NOT REDISCOVER**.

## The Rule

**🚫🚫🚫 CRITICAL: CHECK EXISTING LOCATORS FIRST - DO NOT REDISCOVER (MUST - NO EXCEPTIONS) 🚫🚫🚫**

Before searching for any locator, you MUST:
1. Check if locators for that page already exist
2. If they exist → USE THEM (DO NOT REDISCOVER)
3. If they don't exist → DISCOVER THEM

## Example: Create Ad Workflow

**Scenario:** Create Ad (requires login → navigate to ads → create ad)

### Step 1: Login Page
- ✅ Check: `knowledge/selectors/login-selectors.json` exists
- ✅ Action: **USE EXISTING LOCATORS** - DO NOT rediscover login page locators
- ✅ Use existing locators to login

### Step 2: Navigate to Ads Page
- ✅ Use existing login locators to navigate
- ✅ Check: `knowledge/selectors/ads-selectors.json` exists
- ✅ Action: **USE EXISTING LOCATORS** - DO NOT rediscover ads page locators
- ✅ Use existing locators to navigate to create ad page

### Step 3: Create Ad Page
- ✅ Use existing ads locators to navigate
- ✅ Check: `knowledge/selectors/create-ad-selectors.json` does NOT exist
- ✅ Action: **DISCOVER LOCATORS** for this NEW page only

## What to Check

Before discovering locators, check:

1. **Knowledge System:**
   - `knowledge/selectors/<feature>-selectors.json`

2. **Page Objects:**
   - `pages/<feature>/<Feature>Page.ts`

3. **Platform Knowledge:**
   - `platform-knowledge/features/<feature>.md`

## Violation Consequences

- ❌ Rediscovering locators for pages that already have locators = **INVALID**
- ❌ Not checking existing locators before discovering = **INVALID**
- ❌ Searching for locators that were previously discovered = **INVALID**

## Benefits

- ✅ Faster test generation (reuse existing locators)
- ✅ Consistent locators across tests
- ✅ No duplicate locator discovery
- ✅ Efficient workflow

