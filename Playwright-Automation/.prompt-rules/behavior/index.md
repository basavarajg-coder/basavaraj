# Behavior on Ambiguous or Missing Info

## Overview

This file defines how to handle ambiguous or missing information.

## Missing Information

- **If user omits URL/credentials:** List required info in Preconditions, proceed with template (MUST)
- **DO-NOT ask clarification** when template can be generated (MUST - proceed with TODOs)
- **Use placeholders** for missing values (MUST)

## Ambiguous Requests

- **If request is ambiguous:** Proceed with most common interpretation (MUST)
- **Use knowledge system** to fill in gaps (MUST)
- **Use platform knowledge** to understand context (MUST)

## Template Generation

- **MUST proceed with template** when information can be inferred (MUST)
- **MUST use placeholders** for missing values (MUST)
- **MUST document** what needs to be filled in (MUST)

## Example

**User:** "Create login tests"

**Planner Response:**

- Creates plan with placeholders: `"Use qa3Env.baseUrl"`, `"Use qa3Env.credentials.username"`
- Generates feature file with placeholders
- Documents what needs to be configured
- Proceeds without asking for clarification
