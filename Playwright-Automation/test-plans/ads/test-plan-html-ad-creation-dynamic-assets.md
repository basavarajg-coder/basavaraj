# Test Plan: HTML Ad Creation with Dynamic Asset Mapping

## Overview

This test plan covers creating HTML ads in Template Account where each HTML ad can have multiple ad sizes, and each ad has dynamic assets that need to be mapped to asset source columns. The key challenge is that dynamic asset names are not fixed - they vary based on the HTML file uploaded.

## Problem Statement

### Key Challenges

1. **Variable Dynamic Assets**: Each HTML file extracts different dynamic assets (could be 10, 12, 13, or any number) - **NOT FIXED**
2. **Dynamic Asset Parsing**: Asset names are dynamically parsed when master/HTML file is uploaded - they are NOT known in advance
3. **Dynamic Asset Names**: Asset names are provided in feature file examples at runtime - they come from the parsed HTML file
4. **Mapping Table**: The "Map Assets with Asset Source Columns" modal table rows increase/decrease based on dynamically parsed assets
5. **Flexible Mapping**: Need to map dynamic assets to asset source columns, but asset names are provided at runtime via feature file examples
6. **Dynamic Locator Requirement**: Locator must find rows by Creative Asset Name at runtime, regardless of how many assets are present (10, 12, 13, etc.)

### Difference from Asset Source Column Mapping

| Aspect                | Asset Source Column Mapping       | HTML Ad Dynamic Asset Mapping                |
| --------------------- | --------------------------------- | -------------------------------------------- |
| **Column Names**      | Fixed (known in advance)          | Dynamic (extracted from HTML)                |
| **Number of Columns** | Fixed set                         | Variable (depends on HTML file)              |
| **Mapping Approach**  | Map known columns                 | Discover assets first, then map              |
| **Selector Strategy** | Fixed selectors for known columns | Dynamic selectors based on discovered assets |

## Approach: Discovery-Based Dynamic Mapping

### Phase 1: Discovery Phase (MUST DO FIRST)

**Purpose**: Upload HTML file and discover all dynamic assets before attempting to map them.

**Steps:**

1. **Navigate to Create Ad Page**
   - Navigate to Ads → Create New Ad
   - Click "+ Create new Ad" button
   - **Conditionally handle draft modal** (if appears - depends on existing draft)
     - If draft modal appears: Click "Discard Draft" button to proceed
     - If draft modal does not appear: Continue normally

2. **Upload HTML File**
   - Select Banner → Dynamic Canvas Studio
   - Upload HTML ZIP file
   - **Conditionally handle file size warning** (warning appears only if file exceeds 400KB - depends on master file size)
     - If warning appears: Click anywhere on screen (not just OK button) to dismiss
     - If warning does not appear: Continue normally
   - Wait for system to extract and parse dynamic assets

3. **Open Map Assets Modal**
   - **Click Connect/Map icon button** (highlighted with orange border) in Action Buttons Bar above Asset Source Table
   - This is the PRIMARY button to open "Map Assets with Asset Source Columns" modal
   - Verify modal opens and displays asset mapping table
   - **Note**: Alternative methods (gear icons in table cells) can be used as fallback

4. **Discover Dynamic Assets**
   - Extract all asset names from the modal mapping table
   - Store discovered assets in a data structure
   - Log discovered assets for verification

5. **Verify Asset Count**
   - Count total number of dynamic assets
   - Verify assets match expected count (if known)
   - Handle variable counts gracefully

### Phase 2: Mapping Phase

**Purpose**: Map both STATIC fields and DYNAMIC assets to asset source columns using flexible selectors.

**CRITICAL**: The modal has TWO sections that need mapping:

1. **Static Fields Section** (pink background/red border) - ALWAYS present, same fields for every master
2. **Dynamic Asset Rows Section** (table) - Varies based on HTML file content

**Steps:**

1. **Open Map Assets Modal (if not already open)**
   - Click Connect/Map icon button (orange border) in Action Buttons Bar
   - Verify modal is open

2. **Map Static Fields (Pink Background Section)**
   - **Static Fields**: Creative Name, Creative Group, Reporting Key, Clickthrough URL, Asset Variant, Placement, Latitude, Longitude, Weightage, Activation Start Date, Activation End Date
   - **Locator Strategy**: Find each field by its label text (e.g., "Creative Name"), locate the associated dropdown, select column from feature file example
   - **Mapping Rules**:
     - If column is provided in feature file example: Map to that column
     - If column is NOT provided: Leave dropdown as-is (don't force selection)
   - **Flexible Implementation**: Must work with any column name provided in examples
   - **Example**: If feature file has `| Creative Name | Product Category |`, map "Creative Name" field to "Product Category" column

3. **Map Dynamic Assets (Table Section)**
   - **CRITICAL**: Assets are dynamically parsed when master is uploaded - number can vary (10, 12, 13, etc.)
   - **CRITICAL**: Asset names are provided at runtime via feature file examples - NOT hardcoded
   - Loop through each asset name provided in feature file example
   - For each asset name, find its corresponding row in the mapping table by matching Creative Asset Name
   - Map asset to appropriate asset source column based on feature file examples

4. **Dynamic Locator Strategy (CRITICAL)**
   - **Static Fields**: Use label text to locate field, then find dropdown within field container
   - **Dynamic Assets**: Use table row iteration with runtime asset name matching
   - **Locator Pattern**:
     1. Locate table: `page.locator('table').filter({ hasText: /Creative Master Asset/i })`
     2. Get all rows: `table.locator('tr, [role="row"]')` (exclude header rows)
     3. **For each asset name provided at runtime**:
        - Iterate through all rows (works for any count: 10, 12, 13, etc.)
        - Get first cell (Creative Master Asset column) text
        - Match asset name case-insensitively: `cellText.toLowerCase() === assetName.toLowerCase()`
        - Return matching row
     4. Find dropdown in second cell (Asset Source Column) of matched row
     5. Select column name from feature file example
   - **Key Requirement**: Locator must work regardless of how many assets are present (variable count)
   - **Key Requirement**: Asset names are passed at runtime from feature file - NOT hardcoded

5. **Mapping Configuration**
   - **Feature File Structure**: Use DataTable to pass asset names and column mappings at runtime
   - **Example Structure**:
     ```gherkin
     And I map all dynamic assets with mappings:
       | Creative Asset Name | Asset Source Column |
       | Productimage        | Product Image       |
       | BrandLogo           | Brand Logo          |
       | RetailerLogo       | Retailer Logo       |
     ```
   - **Dynamic Behavior**:
     - Asset names are provided in feature file examples (first column)
     - Column mappings are provided in feature file examples (second column)
     - Number of rows can vary (10, 12, 13, etc.) - feature file supports any number
   - **Matching Rules**:
     - Support exact matches (case-insensitive): "Productimage" → "Product Image"
     - Support exact matches: "BrandLogo" → "Brand Logo"
     - Case-insensitive matching for asset names
   - **Flexible Implementation**:
     - Must work with any number of assets provided in feature file
     - Must work with any asset names provided in feature file
     - Must work with any column names provided in feature file
   - **Static fields mapping**: Must be flexible to handle any column name in examples

## Test Strategy

### Test Structure

```
HTML Ad Creation Tests
├── Single HTML Ad with Single Ad Size
│   ├── HTML file with 10 dynamic assets
│   ├── HTML file with 13 dynamic assets
│   └── HTML file with variable assets
├── Single HTML Ad with Multiple Ad Sizes
│   ├── HTML file with 2 ad sizes (300x250, 728x90)
│   ├── HTML file with 3 ad sizes (300x250, 728x90, 160x600)
│   └── HTML file with 4+ ad sizes
└── Multiple HTML Ads with Multiple Ad Units
    ├── 2 HTML ads, each with 2 ad sizes
    ├── 3 HTML ads, each with 3 ad sizes
    └── Variable combinations
```

### Test Data Structure

```typescript
interface HTMLAdSizeData {
  // HTML file for specific ad size
  sizeFileName: string;
  sizeFilePath: string;
  adUnitType: string; // e.g., "IAB Medium Rectangle (300x250)"
  expectedAssetCount?: number; // Optional - for validation

  // Static Fields Mapping (pink background section)
  staticFieldsMapping?: {
    creativeName?: string; // Column name for Creative Name field
    creativeGroup?: string; // Column name for Creative Group field
    reportingKey?: string; // Column name for Reporting Key field
    clickthroughURL?: string; // Column name for Clickthrough URL field
    assetVariant?: string; // Column name for Asset Variant field
    placement?: string; // Column name for Placement field
    latitude?: string; // Column name for Latitude field
    longitude?: string; // Column name for Longitude field
    weightage?: string; // Column name for Weightage field
    activationStartDate?: string; // Column name for Activation Start Date field
    activationEndDate?: string; // Column name for Activation End Date field
  };

  // Dynamic asset mapping rules for THIS specific ad size
  // Each size can have different assets and different mappings
  // CRITICAL: Asset names are dynamically parsed when master is uploaded
  // CRITICAL: Number of assets can vary (10, 12, 13, etc.) - NOT FIXED
  // CRITICAL: Asset names are provided at runtime via feature file examples
  assetMappings: {
    // Pattern: "Creative Asset Name" (from parsed HTML) -> "Asset Source Column" (from feature file)
    // Examples:
    Productimage?: "Product Image";
    BrandLogo?: "Brand Logo";
    RetailerLogo?: "Retailer Logo";
    ProductName?: "Product Name";
    CTACopy?: "CTA Copy";
    "product-name-color"?: "Product Name Color";
    "CTACopy.color"?: "CTA Copy Color";
    // ... dynamic based on parsed assets for this specific size
    // Number of mappings can vary - feature file supports any number
  };

  // Optional: Custom mapping function for complex cases (specific to this size)
  customMappingFunction?: (discoveredAsset: string) => string | null;
}

interface HTMLAdTestData {
  // Ad folder name (e.g., "ad1", "ad2")
  adFolderName: string;

  // Ad configuration
  adName: string;

  // Multiple ad sizes - each size has its own HTML ZIP file and asset mappings
  adSizes: HTMLAdSizeData[]; // Array of ad sizes, each with its own mappings
}
```

## Implementation Plan

### Step 1: Create Discovery Script

**Purpose**: Upload HTML file and discover all dynamic assets.

**File**: `tests/UI/ads/discover-html-dynamic-assets.spec.ts`

**Key Functions:**

```typescript
async discoverDynamicAssets(page: Page, htmlFilePath: string): Promise<string[]> {
  // 1. Upload HTML file
  // 2. Wait for extraction
  // 3. Open "Map Assets with Asset Source Columns" modal
  // 4. Extract all asset names from table rows (first column - Creative Master Asset)
  // 5. Return array of discovered asset names
  // NOTE: Number of assets can vary (10, 12, 13, etc.) - must handle dynamically
}

async mapDynamicAssetToColumn(
  page: Page,
  assetName: string, // Provided at runtime from feature file
  columnName: string  // Provided at runtime from feature file
): Promise<void> {
  // 1. Locate table: page.locator('table').filter({ hasText: /Creative Master Asset/i })
  // 2. Get all rows: table.locator('tr, [role="row"]') (exclude header rows)
  // 3. Iterate through all rows (works for any count: 10, 12, 13, etc.)
  // 4. For each row, get first cell text (Creative Master Asset)
  // 5. Match asset name case-insensitively: cellText.toLowerCase() === assetName.toLowerCase()
  // 6. Once row is found, locate dropdown in second cell (Asset Source Column)
  // 7. Select column name from feature file example
  // CRITICAL: This approach works regardless of how many assets are present
}
```

**Output**: Array of discovered asset names (e.g., `["Productimage", "BrandLogo", "RetailerLogo", "ProductName", "CTACopy", ...]`)

- **Note**: Number of assets can vary (10, 12, 13, etc.) - array length is dynamic

### Step 2: Create Page Object for HTML Ad Creation

**File**: `pages/CreateHTMLAdPage.ts`

**Key Methods:**

```typescript
class CreateHTMLAdPage extends BasePage {
  // Discovery methods
  async uploadHTMLFile(filePath: string): Promise<void>;
  async discoverDynamicAssets(): Promise<string[]>;

  // Mapping methods
  async openMapAssetsModal(): Promise<void>;
  async mapDynamicAssetToColumn(assetName: string, columnName: string): Promise<void>;
  async mapAllDynamicAssets(mappings: Record<string, string>): Promise<void>;

  // Ad creation methods
  async createAdWithMultipleSizes(
    adName: string,
    adSizes: Array<{
      sizeFilePath: string;
      adUnitType: string;
      assetMappings: Record<string, string>;
    }>
  ): Promise<void>;
  async addAdSize(
    sizeFilePath: string,
    adUnitType: string,
    assetMappings: Record<string, string>
  ): Promise<void>;
}
```

### Step 3: Flexible Selector Strategy

**Key Selectors:**

```typescript
// Modal table structure
const mapAssetsModal = page.locator('text="Map Assets with Asset Source Columns"').locator('..');

// Table rows - dynamic based on discovered assets
const assetMappingTable = mapAssetsModal.locator('table tbody');
const assetRows = assetMappingTable.locator('tr');

// Find row by asset name (flexible)
async findAssetRow(assetName: string): Promise<Locator> {
  return assetMappingTable.locator('tr').filter({ hasText: assetName }).first();
}

// Get asset name from row
async getAssetNameFromRow(row: Locator): Promise<string> {
  return await row.locator('td').first().textContent();
}

// Get dropdown for asset source column mapping
async getAssetSourceColumnDropdown(row: Locator): Promise<Locator> {
  return row.locator('td').nth(1).locator('select, [role="combobox"]');
}
```

### Step 4: Mapping Logic

**Approach**: Iterate through discovered assets and map each one.

```typescript
async mapAllDynamicAssets(
  discoveredAssets: string[],
  mappings: Record<string, string>
): Promise<void> {
  for (const assetName of discoveredAssets) {
    // Find the row for this asset
    const row = await this.findAssetRow(assetName);

    // Get the target column name from mappings
    // Try exact match first, then case-insensitive, then partial match
    const targetColumn =
      mappings[assetName] ||
      mappings[assetName.toLowerCase()] ||
      Object.keys(mappings).find(
        (key) => key.toLowerCase() === assetName.toLowerCase()
      )
        ? mappings[Object.keys(mappings).find((key) => key.toLowerCase() === assetName.toLowerCase())!]
        : null;

    if (targetColumn) {
      // Map asset to column
      await this.mapAssetToColumn(row, targetColumn);
    } else {
      // Log unmapped asset (or use default mapping)
      this.log(
        `Asset "${assetName}" not found in mappings - leaving unmapped or using default`
      );
    }
  }
}

// Usage in workflow:
// For each ad size:
// 1. Upload HTML file
// 2. Discover assets
// 3. Map using that size's specific assetMappings
const discoveredAssets = await pageObject.discoverDynamicAssets();
await pageObject.mapAllDynamicAssets(discoveredAssets, adSize.assetMappings);
```

### Step 5: Test Cases

**File**: `tests/UI/ads/create-html-ad-dynamic-assets.spec.ts`

**Test Scenarios:**

1. **Single HTML Ad - Single Ad Size - 10 Dynamic Assets**
   - Upload HTML file with 10 dynamic assets
   - Discover all 10 assets
   - Map all assets to asset source columns
   - Verify mapping success

2. **Single HTML Ad - Single Ad Size - 13 Dynamic Assets**
   - Upload HTML file with 13 dynamic assets
   - Discover all 13 assets
   - Map all assets to asset source columns
   - Verify mapping success

3. **Single HTML Ad - Multiple Ad Sizes - Variable Assets**
   - Upload HTML file
   - Create ad with 2 ad sizes (300x250, 728x90)
   - Discover assets for each ad size
   - Map assets for each ad size
   - Verify consistency across ad sizes

4. **Multiple HTML Ads - Multiple Ad Units**
   - Upload HTML file 1 → Create ad with 2 sizes
   - Upload HTML file 2 → Create ad with 3 sizes
   - Verify each ad has correct asset mappings

## Selector Strategy Details

### Challenge: Variable Number of Rows

**Solution**: Use table row iteration, not fixed selectors.

**Bad Approach** (Fixed Selectors):

```typescript
// ❌ DON'T DO THIS - won't work for variable assets
const productImageRow = page.locator("tr").nth(0);
const brandLogoRow = page.locator("tr").nth(1);
// ... fixed selectors won't work
```

**Good Approach** (Dynamic Selectors):

```typescript
// ✅ DO THIS - works for any number of assets
const assetMappingTable = page.locator('table[aria-label*="Asset"] tbody');
const allRows = assetMappingTable.locator("tr");

// Iterate through all rows
const assetCount = await allRows.count();
for (let i = 0; i < assetCount; i++) {
  const row = allRows.nth(i);
  const assetName = await row.locator("td").first().textContent();
  // Map based on discovered asset name
}
```

### Locator Priority for Mapping Table

1. **Table Container**: `page.locator('text="Map Assets with Asset Source Columns"').locator('..').locator('table')`
2. **Table Body**: `table.locator('tbody')`
3. **Rows**: `tbody.locator('tr')`
4. **Asset Name Cell**: `row.locator('td').first()` or `row.locator('td[data-asset-name]')`
5. **Column Dropdown**: `row.locator('td').nth(1).locator('select, [role="combobox"]')`

### Finding Assets by Name

**Option 1: Text-based Filter**

```typescript
const assetRow = assetMappingTable.locator("tr").filter({ hasText: assetName }).first();
```

**Option 2: Exact Match**

```typescript
const assetRow = assetMappingTable
  .locator("tr")
  .filter({ has: page.locator(`text="${assetName}"`) })
  .first();
```

**Option 3: Data Attribute (if available)**

```typescript
const assetRow = assetMappingTable.locator(`tr[data-asset-name="${assetName}"]`);
```

## Test Data Examples

### Example 1: HTML Ad with Multiple Sizes (ad1 folder)

```typescript
const htmlAdTestData1: HTMLAdTestData = {
  adFolderName: "ad1",
  adName: "HTML Ad - Multiple Sizes",
  adSizes: [
    {
      sizeFileName: "300x250.zip",
      sizeFilePath: path.join(__dirname, "../../test-data/html-ads/ad1/300x250.zip"),
      adUnitType: "IAB Medium Rectangle (300x250)",
      expectedAssetCount: 10,
      assetMappings: {
        Productimage: "Product Image",
        BrandLogo: "Brand Logo",
        RetailerLogo: "Retailer Logo",
        ProductName: "Product Name",
        CTACopy: "CTA Copy",
        "product-name-color": "Product Name Color",
        "CTACopy.color": "CTA Copy Color",
        BackgroundImage: "Background Image",
        Price: "Price",
        Discount: "Discount",
      },
    },
    {
      sizeFileName: "728x90.zip",
      sizeFilePath: path.join(__dirname, "../../test-data/html-ads/ad1/728x90.zip"),
      adUnitType: "IAB Leaderboard (728x90)",
      expectedAssetCount: 8, // Different size might have different asset count
      assetMappings: {
        Productimage: "Product Image",
        BrandLogo: "Brand Logo",
        ProductName: "Product Name",
        CTACopy: "CTA Copy",
        Price: "Price",
        Discount: "Discount",
        // Note: This size might not have RetailerLogo, BackgroundImage, etc.
      },
    },
    {
      sizeFileName: "160x600.zip",
      sizeFilePath: path.join(__dirname, "../../test-data/html-ads/ad1/160x600.zip"),
      adUnitType: "IAB Wide Skyscraper (160x600)",
      expectedAssetCount: 12,
      assetMappings: {
        Productimage: "Product Image",
        BrandLogo: "Brand Logo",
        RetailerLogo: "Retailer Logo",
        ProductName: "Product Name",
        CTACopy: "CTA Copy",
        "product-name-color": "Product Name Color",
        "CTACopy.color": "CTA Copy Color",
        BackgroundImage: "Background Image",
        Price: "Price",
        Discount: "Discount",
        Rating: "Rating",
        ReviewCount: "Review Count",
      },
    },
  ],
};
```

### Example 2: HTML Ad with Different Asset Counts (ad2 folder)

```typescript
const htmlAdTestData2: HTMLAdTestData = {
  adFolderName: "ad2",
  adName: "HTML Ad - Variable Assets",
  adSizes: [
    {
      sizeFileName: "300x250.zip",
      sizeFilePath: path.join(__dirname, "../../test-data/html-ads/ad2/300x250.zip"),
      adUnitType: "IAB Medium Rectangle (300x250)",
      expectedAssetCount: 13,
      assetMappings: {
        Productimage: "Product Image",
        BrandLogo: "Brand Logo",
        RetailerLogo: "Retailer Logo",
        ProductName: "Product Name",
        CTACopy: "CTA Copy",
        "product-name-color": "Product Name Color",
        "CTACopy.color": "CTA Copy Color",
        BackgroundImage: "Background Image",
        Price: "Price",
        Discount: "Discount",
        Rating: "Rating",
        ReviewCount: "Review Count",
        Availability: "Availability",
      },
    },
    {
      sizeFileName: "728x90.zip",
      sizeFilePath: path.join(__dirname, "../../test-data/html-ads/ad2/728x90.zip"),
      adUnitType: "IAB Leaderboard (728x90)",
      expectedAssetCount: 10, // Different count for this size
      assetMappings: {
        Productimage: "Product Image",
        BrandLogo: "Brand Logo",
        ProductName: "Product Name",
        CTACopy: "CTA Copy",
        Price: "Price",
        Discount: "Discount",
        Rating: "Rating",
        ReviewCount: "Review Count",
        Availability: "Availability",
        // This size might have different assets than 300x250
      },
    },
  ],
};
```

### Folder Structure

The HTML ad files should be organized in folders, with each ad folder containing multiple ZIP files for different ad sizes:

```
test-data/
  html-ads/
    ad1/
      300x250.zip          (IAB Medium Rectangle)
      728x90.zip            (IAB Leaderboard)
      160x600.zip           (IAB Wide Skyscraper)
      ...
    ad2/
      300x250.zip
      728x90.zip
      ...
    ad3/
      300x250.zip
      728x90.zip
      160x600.zip
      970x250.zip
      ...
```

**Path Pattern**: `test-data/html-ads/<ad-folder>/<size-file>.zip`

**Key Points:**

- Each ad folder (ad1, ad2, etc.) represents one HTML ad
- Each ZIP file in the folder represents a different ad size for that ad
- **Each size has its own asset mappings** (different sizes may extract different assets)
- Each size may have different asset counts (discovered dynamically)
- Asset mappings are specific to each size's HTML file

## Workflow Summary

### Complete Workflow

1. **Navigate to Create Ad Page**
   - Navigate to Create Ad page
   - Click "+ Create new Ad" button
   - **Conditionally handle draft modal** (if appears - depends on existing draft)
     - If draft modal appears: Click "Discard Draft" button to proceed
     - If draft modal does not appear: Continue normally

2. **Upload HTML File**
   - Select Banner → Dynamic Canvas Studio
   - Upload HTML ZIP file
   - **Conditionally handle file size warning** (warning appears only if file exceeds 400KB - depends on master file size)
     - If warning appears: Click anywhere on screen (not just OK button) to dismiss
     - If warning does not appear: Continue normally
   - Wait for extraction

3. **Open Map Assets Modal**
   - Click Connect/Map icon button (orange border) in Action Buttons Bar above Asset Source Table
   - Verify "Map Assets with Asset Source Columns" modal opens

4. **Map Static Fields (Pink Background Section)**
   - Map static fields to columns from feature file examples:
     - Creative Name → Column from example (if provided)
     - Creative Group → Column from example (if provided)
     - Reporting Key → Column from example (if provided)
     - Other static fields → Columns from examples (if provided)
   - **Locator Strategy**: Find field by label text, locate dropdown, select column
   - **Note**: If column not provided, leave dropdown as-is

5. **Discover Dynamic Assets**
   - Extract all asset names from modal table
   - Store in array: `discoveredAssets = ["Productimage", "BrandLogo", ...]`

6. **Map Dynamic Assets**
   - For each discovered asset:
     - Find corresponding row in table
     - Get target column name from mappings
     - Select column from dropdown
   - Save mappings

7. **Create Ad with Multiple Sizes**
   - For each ad size in the adSizes array:
     - Upload HTML ZIP file for that size
     - Discover dynamic assets for that size
     - Map assets for that size using its specific assetMappings
     - Add the size to the ad
   - Each size uses its own asset mappings (from adSize.assetMappings)
   - Each size may have different assets and different mappings
   - Each size may have different asset counts (handled dynamically)

8. **Verify**
   - Verify all assets are mapped correctly
   - Verify ad is created successfully
   - Verify all ad sizes have correct mappings

## Key Principles

1. **Discovery First**: Always discover assets before attempting to map them
2. **Flexible Selectors**: Use table row iteration, not fixed selectors
3. **Parameterized Mappings**: Use test data with mapping rules
4. **Handle Variability**: Code must handle 10, 13, or any number of assets
5. **Graceful Handling**: Handle unmapped assets gracefully (log or use defaults)
6. **Conditional Draft Modal Handling**: Draft modal appears conditionally when clicking "Create new Ad" (depends on existing draft)
   - If draft modal appears: Click "Discard Draft" button to proceed
   - If draft modal does not appear: Continue normally
7. **Conditional Warning Handling**: File size warning appears conditionally (depends on master file size)
   - If warning appears: Click anywhere on screen to dismiss (not just OK button)
   - If warning does not appear: Continue normally

## Next Steps

1. **Create Discovery Script**: `discover-html-dynamic-assets.spec.ts`
2. **Create Page Object**: `CreateHTMLAdPage.ts`
3. **Create Test Cases**: `create-html-ad-dynamic-assets.spec.ts`
4. **Test with Real HTML Files**: Upload actual HTML files and verify discovery works
5. **Refine Selectors**: Based on actual UI structure
6. **Add More Test Scenarios**: Multiple ads, multiple sizes, etc.

## Questions to Answer During Implementation

1. **How are dynamic assets extracted?**
   - Are they shown immediately after upload?
   - Do we need to click something to see them?
   - Are they in a specific modal or page section?

2. **What is the exact table structure?**
   - What are the column headers?
   - How are rows structured?
   - Are there any data attributes we can use?

3. **How to handle asset name variations?**
   - Case sensitivity?
   - Spaces vs underscores?
   - Partial matches?

4. **How to handle multiple ad sizes?**
   - Do we map assets once for all sizes?
   - Or map separately for each size?
   - How to ensure consistency?

Last Updated: 2025-12-04
