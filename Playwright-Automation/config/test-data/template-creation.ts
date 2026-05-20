/**
 * ============================================================================
 * TEMPLATE CREATION TEST DATA - Environment-Specific
 * ============================================================================
 * This file contains environment-specific test data for Template Creation tests.
 * 
 * Purpose:
 * - Stores test data (ad names, template names, product selection methods) per environment
 * - Allows tests to run across all environments using environment-specific data
 * - Handles cases where test data doesn't exist in certain environments
 * 
 * Structure:
 * - Each environment has its own test data object
 * - Each organization within an environment can have its own test data
 * - Test data includes: ad names, template names, product selection methods
 * 
 * Usage:
 * - Import in tests: import { getTemplateCreationTestData } from 'config/test-data/template-creation'
 * - Use in tests: const testData = getTemplateCreationTestData(envName, orgId)
 * - Access data: testData.adName, testData.templateName, etc.
 * 
 * Environment-Specific Data:
 * - If an ad doesn't exist in one environment, provide an alternative ad name
 * - If an ad doesn't exist in an organization, provide organization-specific ad name
 * - Tests will use the appropriate data based on current environment/organization
 * 
 * Adding New Environments:
 * - Add new environment object with test data
 * - Add organization-specific data if needed
 * - Update getTemplateCreationTestData function to handle new environment
 * ============================================================================
 */

import { getCurrentEnvironment } from '../../src/framework/env-loader';

export interface TemplateCreationTestData {
  // Ad names for happy path scenarios
  adName: string;
  
  // Product Selection Method
  productSelectionMethod: string;
  
  // Template names (with timestamp for uniqueness)
  // NOTE: templateName is NOT used directly - use templateNamePrefix with generateUniqueTemplateName()
  templateName: string; // Deprecated - kept for backward compatibility, use templateNamePrefix instead
  templateNamePrefix: string; // REQUIRED: Prefix for generating unique names (e.g., "QA3 Template")
  
  // Ad names for validation scenarios
  adWithDifferentAssetSourceMappings?: string; // Ad with different asset source mappings across ad units
  
  // Template Details - Pre-filled disabled fields (read-only, verify values)
  adFormat?: string; // Ad format (e.g., "Banner") - DISABLED field, verify value
  adSizes?: string; // Ad sizes (e.g., "IAB Medium Rectangle (160x600)") - DISABLED field, verify value
  
  // Template Details - Required fields
  retailer?: string; // Retailer selection (required dropdown)
  inventoryType?: string; // Inventory Type selection (required dropdown)
  creativeStyle?: string; // Creative Style selection (required dropdown)
  clickThroughUrl?: string; // Click-Through URL (required input)
  
  // Template Details - Optional fields
  templateCategory?: string[]; // Template Category selection (optional dropdown)
  templateDescription?: string; // Template Description (optional textarea)
}

// Environment-specific test data
// Each environment can have multiple test data objects for different examples
const testDataByEnvironment: Record<string, Record<string, TemplateCreationTestData>> = {
  qa1: {
    example1: {
      adName: "TODO", // TODO: Add QA1 ad name that exists in QA1 Template Account
      productSelectionMethod: "Fixed Product Selection",
      templateName: "TODO", // TODO: Add QA1 template name
      templateNamePrefix: "QA1 Template",
      adWithDifferentAssetSourceMappings: "TODO", // TODO: Add QA1 ad with different mappings
      // Template Details - Pre-filled disabled fields (verify values)
      adFormat: "TODO", // TODO: Verify actual ad format from selected ad
      adSizes: "TODO", // TODO: Verify actual ad sizes from selected ad
      // Template Details - Required fields
      retailer: "TODO", // TODO: Add retailer selection (required dropdown option)
      inventoryType: "TODO", // TODO: Add inventory type selection (required dropdown option)
      creativeStyle: "TODO", // TODO: Add creative style selection (required dropdown option)
      clickThroughUrl: "https://example.com", // TODO: Add click-through URL
      templateCategory: ["TODO"], // TODO: Add template category selection (required dropdown option)
      templateDescription: "Template created in QA1 environment",
    },
    // Add more examples for QA1:
    // example2: { ... },
    // example3: { ... },
  },
  qa2: {
    example1: {
      adName: "TODO", // TODO: Add QA2 ad name that exists in QA2 Template Account
      productSelectionMethod: "Fixed Product Selection",
      templateName: "TODO", // TODO: Add QA2 template name
      templateNamePrefix: "QA2 Template",
      adWithDifferentAssetSourceMappings: "TODO", // TODO: Add QA2 ad with different mappings
      // Template Details - Pre-filled disabled fields (verify values)
      adFormat: "TODO", // TODO: Verify actual ad format from selected ad
      adSizes: "TODO", // TODO: Verify actual ad sizes from selected ad
      // Template Details - Required fields
      retailer: "TODO", // TODO: Add retailer selection (required dropdown option)
      inventoryType: "TODO", // TODO: Add inventory type selection (required dropdown option)
      creativeStyle: "TODO", // TODO: Add creative style selection (required dropdown option)
      clickThroughUrl: "https://example.com", // TODO: Add click-through URL
      templateCategory: ["TODO"], // TODO: Add template category selection (required dropdown option)
      templateDescription: "Template created in QA2 environment",
    },
    // Add more examples for QA2:
    // example2: { ... },
  },
  qa3: {
    example1: {
      adName: "Havas | PSD | Hybrid", // Ad name from codegen - verified to exist
      productSelectionMethod: "Fixed Product Selection",
      templateName: "TODO", // TODO: Add QA3 template name (will be generated with timestamp)
      templateNamePrefix: "QA3 Template",
      adWithDifferentAssetSourceMappings: "TODO", // TODO: Add QA3 ad with different mappings
      // Template Details - Pre-filled disabled fields (verify values)
      adFormat: "Banner", // From codegen
      adSizes: "IAB Medium Rectangle (300x600)", // From codegen
      // Template Details - Required fields
      retailer: "Amazon", // From codegen
      inventoryType: "Onsite", // From codegen (O = Online)
      creativeStyle: "Static Banner", // From codegen
      clickThroughUrl: "https://example.com", // TODO: Add click-through URL
      templateCategory: ["Full Funnel", "Electronics"], // From codegen (testId)
      templateDescription: "Template created in QA3 environment By Automation",
    },
    // Add more examples for QA3:
    // example2: {
    //   adName: "Another QA3 Ad",
    //   productSelectionMethod: "Dynamic Product Selection",
    //   templateNamePrefix: "QA3 Template Dynamic",
    //   adFormat: "Video",
    //   adSizes: "IAB Wide Skyscraper (160x600)",
    //   retailer: "Amazon",
    //   inventoryType: "Display",
    //   creativeStyle: "Standard",
    //   clickThroughUrl: "https://amazon.com",
    //   templateCategory: "Electronics",
    //   templateDescription: "Dynamic product selection template",
    // },
  },
  qa4: {
    example1: {
      adName: "TODO", // TODO: Add QA4 ad name that exists in QA4 Template Account
      productSelectionMethod: "Fixed Product Selection",
      templateName: "TODO", // TODO: Add QA4 template name
      templateNamePrefix: "QA4 Template",
      adWithDifferentAssetSourceMappings: "TODO", // TODO: Add QA4 ad with different mappings
      // Template Details - Pre-filled disabled fields (verify values)
      adFormat: "TODO", // TODO: Verify actual ad format from selected ad
      adSizes: "TODO", // TODO: Verify actual ad sizes from selected ad
      // Template Details - Required fields
      retailer: "TODO", // TODO: Add retailer selection (required dropdown option)
      inventoryType: "TODO", // TODO: Add inventory type selection (required dropdown option)
      creativeStyle: "TODO", // TODO: Add creative style selection (required dropdown option)
      clickThroughUrl: "https://example.com", // TODO: Add click-through URL
      templateCategory: ["TODO"], // TODO: Add template category selection (required dropdown option)
      templateDescription: "Template created in QA4 environment",
    },
    // Add more examples for QA4:
    // example2: { ... },
  },
  qa5: {
    example1: {
      adName: "12th Feb | ADSP | Coursel | FinalTemplate | ByVivek2", // Ad visible in screenshot
      productSelectionMethod: "Fixed Product Selection",
      templateName: "TODO", // TODO: Add QA5 template name
      templateNamePrefix: "QA5 Template",
      adWithDifferentAssetSourceMappings: "TODO", // TODO: Add QA5 ad with different mappings
      // Template Details - Pre-filled disabled fields (verify values)
      adFormat: "Banner", // TODO: Verify actual ad format from selected ad (default assumption)
      adSizes: "IAB Medium Rectangle (160x600)", // TODO: Verify actual ad sizes from selected ad (default assumption)
      // Template Details - Required fields
      retailer: "TODO", // TODO: Add retailer selection (required dropdown option)
      inventoryType: "TODO", // TODO: Add inventory type selection (required dropdown option)
      creativeStyle: "TODO", // TODO: Add creative style selection (required dropdown option)
      clickThroughUrl: "https://example.com", // TODO: Add click-through URL
      templateCategory: ["TODO"], // TODO: Add template category selection (required dropdown option)
      templateDescription: "Template created in QA5 environment",
    },
    // Organization-specific examples for QA5:
    "vivekkumar-jrf1890": {
      adName: "12th Feb | ADSP | Coursel | FinalTemplate | ByVivek2", // Ad visible in screenshot for this org
      productSelectionMethod: "Fixed Product Selection",
      templateName: "TODO", // TODO: Add QA5 template name
      templateNamePrefix: "Vivek QA5 Template",
      adFormat: "Banner", // TODO: Verify actual ad format
      adSizes: "IAB Medium Rectangle (160x600)", // TODO: Verify actual ad sizes
      retailer: "TODO", // TODO: Add retailer selection
      inventoryType: "TODO", // TODO: Add inventory type selection
      creativeStyle: "TODO", // TODO: Add creative style selection
      clickThroughUrl: "https://example.com",
      templateCategory: ["TODO"], // TODO: Add template category selection
      templateDescription: "Template created in QA5 vivekkumar organization",
    },
    // Organization-specific examples:
    // "abhishekqa5-retailer-alw8390": {
    //   adName: "Ad specific to abhishekqa5 organization",
    //   productSelectionMethod: "Fixed Product Selection",
    //   templateNamePrefix: "AbhishekQA5 Template",
    //   adFormat: "Banner",
    //   adSizes: "IAB Medium Rectangle (300x250)",
    //   retailer: "Amazon",
    //   inventoryType: "Display",
    //   creativeStyle: "Standard",
    //   clickThroughUrl: "https://amazon.com",
    //   templateCategory: "Electronics",
    //   templateDescription: "Template for abhishekqa5 organization",
    // },
    // "vivekkumar-jrf1890": {
    //   adName: "Ad specific to vivekkumar organization",
    //   productSelectionMethod: "Fixed Product Selection",
    //   templateNamePrefix: "Vivek Template",
    //   adFormat: "Banner",
    //   adSizes: "IAB Medium Rectangle (160x600)",
    //   retailer: "Walmart",
    //   inventoryType: "Display",
    //   creativeStyle: "Standard",
    //   clickThroughUrl: "https://walmart.com",
    //   templateCategory: "Appliances",
    //   templateDescription: "Template for vivekkumar organization",
    // },
    // Add more examples for QA5:
    // example2: { ... },
  },
};

/**
 * Get template creation test data for current environment
 * @param envName - Environment name (qa1, qa2, qa3, etc.) - defaults to current environment
 * @param exampleKey - Example key (e.g., "example1", "example2") - defaults to "example1"
 * @param orgId - Organization ID (optional) - for organization-specific test data
 * @returns TemplateCreationTestData object with test data for the environment
 */
export function getTemplateCreationTestData(
  envName?: string,
  exampleKey: string = "example1",
  orgId?: string,
  pageUrl?: string
): TemplateCreationTestData {
  let currentEnv = envName || getCurrentEnvironment();
  
  // Detect environment from URL if available (for cases where TEST_ENV doesn't match actual URL)
  if (!envName && pageUrl) {
    if (pageUrl.includes('.qa5.')) {
      currentEnv = 'qa5';
      console.log(`🔍 Detected QA5 environment from URL: ${pageUrl}`);
    } else if (pageUrl.includes('.qa4.')) {
      currentEnv = 'qa4';
    } else if (pageUrl.includes('.qa3.')) {
      currentEnv = 'qa3';
    } else if (pageUrl.includes('.qa2.')) {
      currentEnv = 'qa2';
    } else if (pageUrl.includes('.qa1.')) {
      currentEnv = 'qa1';
    }
  }
  
  const envData = testDataByEnvironment[currentEnv.toLowerCase()];
  
  if (!envData) {
    console.warn(`No test data found for environment: ${currentEnv}, using qa3 defaults`);
    return testDataByEnvironment.qa3?.example1 || getDefaultTestData();
  }
  
  // Try organization-specific data first (e.g., "vivekkumar-jrf1890")
  // Extract org from URL if orgId not provided
  let actualOrgId = orgId;
  if (!actualOrgId && pageUrl) {
    const orgMatch = pageUrl.match(/https?:\/\/([^.]+)\.app\./);
    if (orgMatch && orgMatch[1]) {
      actualOrgId = orgMatch[1];
      console.log(`🔍 Detected organization from URL: ${actualOrgId}`);
    }
  }
  
  if (actualOrgId && envData[actualOrgId]) {
    console.log(`✅ Using organization-specific test data for: ${actualOrgId}`);
    const orgData = envData[actualOrgId];
    if (orgData) {
      return orgData;
    }
  }
  
  // Try example key (example1, example2, etc.)
  if (envData[exampleKey]) {
    return envData[exampleKey];
  }
  
  // Fall back to example1 if specified example doesn't exist
  return envData.example1 || getDefaultTestData();
}

/**
 * Get all test data examples for an environment (useful for parameterized tests)
 * @param envName - Environment name (qa1, qa2, qa3, etc.) - defaults to current environment
 * @returns Array of test data objects with their keys
 */
export function getAllTemplateCreationTestData(
  envName?: string
): Array<{ key: string; data: TemplateCreationTestData }> {
  const currentEnv = envName || getCurrentEnvironment();
  const envData = testDataByEnvironment[currentEnv.toLowerCase()];
  
  if (!envData) {
    return [{ key: "example1", data: getDefaultTestData() }];
  }
  
  return Object.entries(envData).map(([key, data]) => ({
    key,
    data,
  }));
}

/**
 * Get default test data (fallback)
 */
function getDefaultTestData(): TemplateCreationTestData {
  return {
    adName: "Test Ad",
    productSelectionMethod: "Fixed Product Selection",
    templateName: "Test Template",
    templateNamePrefix: "Test Template",
    adFormat: "Banner",
    adSizes: "IAB Medium Rectangle (160x600)",
    retailer: "Test Retailer",
    inventoryType: "Test Inventory Type",
    creativeStyle: "Test Creative Style",
    clickThroughUrl: "https://example.com",
    templateCategory: ["Test Category"],
    templateDescription: "Test template description",
  };
}

/**
 * Generate unique template name with timestamp
 * @param prefix - Template name prefix (e.g., "QA3 Template")
 * @returns Unique template name with timestamp
 */
export function generateUniqueTemplateName(prefix: string = "Template"): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  return `${prefix} ${timestamp}`;
}


