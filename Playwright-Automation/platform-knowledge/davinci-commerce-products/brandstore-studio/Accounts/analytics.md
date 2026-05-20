# BrandStore Studio – Analytics

## Overview

OpenAI does **not provide built-in analytics reports** for GPT app developers. This means the analytics available in BrandStore Studio are limited to what is explicitly sent to the app's MCP server during an active request.

## What OpenAI Does NOT Provide to App Developers

### App Usage Metrics (Not Available)
- Number of users
- Number of sessions
- Frequency of use
- Retention / repeat usage
- Install / enable counts

### Conversation Data (Not Available)
- User prompts
- Assistant responses
- Full or partial conversation transcripts
- Conversation metadata (length, turns, intent, etc.)

### Tool-Level Analytics (Not Available)
- How often tools are invoked
- Which tools are most used
- Success vs. failure rates
- Latency or performance metrics

### User-Level Insights (Not Available)
- User identities
- Demographics, location, ChatGPT account attributes
- Any cross-app or cross-conversation behavior

### Discovery & Directory Data (Not Available)
- Impressions in the App Directory
- Click-through rate
- Ranking or visibility metrics

## What IS Captured

The only data available is what is **explicitly sent to the app MCP server** during an active request (tool invocation payloads):

| # | Core Metric | Meaning | Captured? |
|---|---|---|---|
| 1 | App Connected | User connects to the app (from chat or App library) | ❌ No |
| 2 | Tool Triggered | When user prompts by selecting the App or GPT invokes a tool | ✅ Yes |
| 3 | User ID | "Subject ID" — unique per user+app combination; consistent across devices/browsers | ✅ Yes |
| 4 | Session ID | ID for each user session; user can invoke tools multiple times per session | ✅ Yes |
| 5 | User Prompt Keywords | GPT-optimized version of prompts with keywords (not the actual prompt text) | ✅ Yes |
| 6 | User Location (approx.) | Can be city, country, region, IP, pin code, etc. | ✅ Yes |
| 7 | UI Widget Clicks | Interactions on the UI widget (excluding actions that trigger other tools) | ❌ No |
| 8 | User Redirection to External Site | Interactions on the UI widget that route users to external sites | ❌ No |

Last updated: 2026-04-22
