# BrandStore Studio – Tools & UI

## Tool Library

BrandStore provides a library of **pre-built tools** that define the functional capabilities of the storefront. For Phase 1, only the tools available in the tool library can be supported.

### Core Tools

| Tool | Description | Default UI |
|---|---|---|
| **Product Listing** | Browse and discover products | Carousel or List UI |
| **Product Details Page** | Rich product information | Detail Card UI |
| **Lifestyle/Content Listing** | Browse content like recipes, articles | Carousel or List UI |
| **Lifestyle/Content Details** | Individual content pages with featured products | Lifestyle Details UI |
| **Purchase Options** | Buy online or find stores | Purchase Options UI |
| **Store Locator** | Interactive map with store listings | Map UI |

### Tool Constraints

- Maximum of **2 primary actions per tool** (1 for lifestyle content modules)
- At least **one purchase option** (Buy Online or Find Stores) must remain enabled on purchase tools

## UI Modules

Each tool is paired with a **visual UI module** that renders within the ChatGPT conversation:

| Module | Description |
|---|---|
| **Carousel Module** | Horizontal scrolling product/content cards |
| **List Module** | Vertical list layout |
| **Detail Card Module** | Rich single-item detail view |
| **Lifestyle/Content Module** | Content detail with featured products section |
| **Map Module** | Interactive store locator map |
| **Purchase Options Module** | Purchase flow with cart options |

## Design Configurator

For each tool, users can **toggle design components on/off**:

- Primary Image
- Title
- Sub-Title
- Detail Text
- Rating
- Price
- Custom Badge
- Featured Products Section *(for lifestyle content)*
- Buy Online / Find Stores options *(for purchase options UI)*

## Configuring a Tool (Step-by-Step)

1. In **Step 2 (Tools & UI)**, select a tool from the left sidebar
2. Choose a **UI widget template** (Carousel, List, Detail Card, etc.)
3. In **Step 4 (Configure Tools)**, use the carousel navigation to switch between tools
4. **Toggle design components** (Image, Title, Rating, Price, etc.)
5. Configure **primary actions** — set labels, enable/disable, assign triggers
6. Add a **tool description** for AI context

## Action System

**Primary Actions** (max 2 per tool, 1 for lifestyle content):

- Configurable buttons: "Know More", "Buy Options", "See Recipes", "Visit Site", "Get Directions"
- Each action can **trigger another tool** or **open an external link**
- Action labels are **renamable**

Last updated: 2026-04-22
