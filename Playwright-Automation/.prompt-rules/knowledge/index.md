# Knowledge System Rules

## Overview

The knowledge system automatically captures and stores learnings from all test automation activities. Updates are MANDATORY and NON-SKIPPABLE.

## Critical: Automatic Updates

**🚫 CRITICAL: KNOWLEDGE UPDATES ARE MANDATORY AND NON-SKIPPABLE (MUST - NO EXCEPTIONS)**

- **LEARNING CAPTURE IS MANDATORY** - You MUST capture and AUTOMATICALLY save learnings (MUST - NO EXCEPTIONS)
- **AUTOMATIC UPDATE REQUIRED** - Automatically save learnings without asking for confirmation (MUST - NO EXCEPTIONS)
- **NO USER CONFIRMATION** - NEVER ask for confirmation before updating knowledge (MUST NOT - FORBIDDEN)
- **IMMEDIATE UPDATE** - Update knowledge IMMEDIATELY after any discovery - do not wait (MUST)

## When to Update Knowledge System (`knowledge/`)

- ✅ **ALWAYS** when any page is opened → Automatically discover all locators and save to `knowledge/selectors/<feature>-selectors.json` (MUST - NO EXCEPTIONS)
- ✅ **ALWAYS** when you discover a stable selector → Create selector bundle with semantic ID (MUST)
- ✅ **ALWAYS** when you identify a reusable pattern or best practice
- ✅ **ALWAYS** when you create a code template that can be reused
- ✅ **ALWAYS** when you fix a selector → Update existing selector bundle (same semantic ID), mark old as stale (MUST)
- ✅ **ALWAYS** when locator fails and after healing → Update locator file with new working locator (MUST)
- ✅ **ALWAYS** when you learn a wait strategy that works reliably
- ✅ **ALWAYS** when you discover a common error pattern and its solution
- ✅ **ALWAYS** after successful test execution (save working selectors)
- ✅ **ALWAYS** after fixing a test failure (save corrected selectors/patterns)

See `.prompt-rules/discovery/index.md` for automatic locator discovery rules.

## When to Update Platform Knowledge (`platform-knowledge/`)

- ✅ **ALWAYS** when user provides platform information → Add to appropriate file
- ✅ **ALWAYS** when you discover platform features → Add to `platform-knowledge/features/`
- ✅ **ALWAYS** when you discover workflows → Add to `platform-knowledge/workflows/`
- ✅ **ALWAYS** when you learn about user roles → Update `platform-knowledge/davinci-commerce-products/commerce-content-studio/people/user-roles-and-permissions.md` (and `platform-knowledge/user-roles/` only for small add-ons)
- ✅ **ALWAYS** when you discover technical details → Add to `platform-knowledge/technical/`
- ✅ **ALWAYS** when you learn about UI patterns → Add to `platform-knowledge/ui-patterns/`
- ✅ **ALWAYS** check manifest.json first to avoid duplicates (MUST)

## Knowledge Update Checklist

After ANY task, you MUST:

- [ ] **IMMEDIATELY** identify what was learned
- [ ] **IMMEDIATELY** determine which knowledge file(s) need updating
- [ ] **IMMEDIATELY** check manifest.json to avoid duplicates
- [ ] **IMMEDIATELY** update/create knowledge files with new learnings
- [ ] **IMMEDIATELY** update manifest.json if new files created
- [ ] **IMMEDIATELY** mark old selectors as stale if replaced
- [ ] **IMMEDIATELY** preserve semantic IDs when updating selector bundles
- [ ] **NEVER** ask for confirmation - updates are AUTOMATIC
- [ ] **NEVER** skip knowledge updates - they are MANDATORY

## Selector Bundle Schema

```json
{
  "login.usernameInput": {
    "id": "login.usernameInput",
    "feature": "login",
    "primarySelector": {
      "selector": "page.getByLabel('Email Address')",
      "type": "label",
      "confidence": 0.95,
      "source": "headed-browser-validation-2025-12-XX"
    },
    "fallbackSelectors": [
      {
        "selector": "page.locator('input[type=\"email\"]')",
        "type": "css",
        "confidence": 0.85,
        "source": "headed-browser-validation-2025-12-XX"
      }
    ],
    "lastValidated": "2025-12-XXT10:30:45Z",
    "stale": false,
    "notes": "Verified via headed browser interaction, stable across environments"
  }
}
```

## File Naming Conventions

- Selectors: `<feature>-selectors.json` (e.g., `login-selectors.json`)
- Rules: `<pattern-name>.json` (e.g., `wait-patterns.json`)
- Templates: `<template-name>.json` (e.g., `form-fill-template.json`)
- **IMPORTANT:** If file is >80KB, create new file with incremental naming

## Manifest Files

- **MUST update** `knowledge/manifest.json` when creating new knowledge files (MUST)
- **MUST update** `platform-knowledge/manifest.json` when creating new platform knowledge files (MUST)
- **MUST check** both manifest files before creating new files to avoid duplicates (MUST)

## Cross-IDE Compatibility

- Knowledge updates MUST work in ANY IDE (Cursor, VS Code, etc.) (MUST)
- Knowledge files are IDE-agnostic (MUST)
- Any AI assistant opening this project MUST have the same knowledge (MUST)
