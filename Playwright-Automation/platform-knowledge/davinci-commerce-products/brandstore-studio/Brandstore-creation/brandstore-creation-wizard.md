# BrandStore Studio – BrandStore Creation Wizard

## Overview

Creating a new BrandStore follows a **guided 6-step wizard**. Progress is maintained across steps, and users can navigate back to any previously visited step.

## Starting the Wizard

1. Navigate to an **Account Dashboard**
2. Click **"Create New Brandstore"**
3. Complete the 6-step builder flow

## Step 1: BrandStore Basics

Define the foundational identity of the BrandStore:

- **App name** *(required to proceed past Step 1)*
- **Industry**
- **Category**
- **Behavior style**
- **Purpose**
- **Description**

## Step 2: Tools & UI

- Select **tools (capabilities)** from the Tool Library
- Assign **UI widget templates** to each tool (Carousel, List, Detail Card, etc.)
- **At least one tool must be selected** to continue

## Step 3: Branding & Identity

- Upload **logos** (light and dark variants)
- Upload **brand images** (light and dark variants)
- Configure **light/dark mode colors**
- Set **action button styling** (container & text colors for Primary + Accent, both modes)
- Optionally enable **age gating**

## Step 4: Configure Tools

- Fine-tune **design components** per tool (toggle on/off: Image, Title, Sub-Title, Detail Text, Rating, Price, Custom Badge)
- Configure **primary actions** — set labels, enable/disable, assign triggers
- Add a **tool description** for AI context
- Use carousel navigation to switch between tools

## Step 5: Knowledge & Data

- Connect **content sources** per tool (Manual Upload, S3, Google Sheet, MCP endpoint)
- Optionally add **country/region-specific** content source mapping
- Run **validation** to check content sufficiency against configured tool features
- Click **"Generate Brandstore"** to process all configurations

## Step 6: Ready to Publish

- Copy the **MCP Server URL** and submit to OpenAI's ChatGPT App Directory
- Complete **domain verification** using the provided token
- Once approved by OpenAI, paste the **ChatGPT App link** back into the Studio UI
- Review application details summary (Templates, Branding, Data Sources, Modules, Testing status)
- Generate a **QR code** for the published BrandStore

## Builder Flow Constraints

- Step navigation allows going back to any **previously visited** step
- Progress is maintained across steps
- App name is **required** to proceed past Step 1
- At least one tool must be selected in Step 2 to continue

Last updated: 2026-04-22
