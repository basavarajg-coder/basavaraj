/**
 * ============================================================================
 * NON-INTEGRATED RPF CAMPAIGN TEST DATA - Environment-Specific
 * ============================================================================
 * This file contains environment-specific test data for DaVinci Non-Integrated 
 * Retailer Product Feed (RPF) Campaign Creation tests.
 * 
 * Purpose:
 * - Stores test data for campaign creation with multiple ad groups
 * - Manages template names, media channels, and product selections
 * - Handles environment-specific variations
 * - Generates unique campaign names (cannot reuse names)
 * 
 * Usage:
 * - Import in tests: import { getNonIntegratedRpfCampaignData, generateUniqueCampaignName } from 'config/test-data/non-integrated-rpf-campaign'
 * - Get test data: const config = getNonIntegratedRpfCampaignData()
 * - Generate unique name: const campaignName = generateUniqueCampaignName("RPF Campaign")
 * 
 * Important:
 * - Campaign names MUST be unique - cannot create campaign with same name twice
 * - Always use generateUniqueCampaignName() to create campaign names
 * - Product names must match exactly what appears in the UI (use partial match in code)
 * ============================================================================
 */

import { getCurrentEnvironment } from '../../src/framework/env-loader';

/**
 * Ad Group Configuration
 * Defines products to be selected for each ad group
 */
export interface AdGroupConfig {
  name: string; // Ad group name (e.g., "AdGroup1")
  id: string; // Ad group ID (e.g., "AdGroupId1")
  products: string[]; // Array of product names to select
}

/**
 * Non-Integrated RPF Campaign Test Data Configuration
 */
export interface NonIntegratedRpfCampaignConfig {
  templateName: string; // Template to use (e.g., "PSD_Hybrid_NonIntegrated")
  mediaChannel: string; // Media channel name (e.g., "tagGen_GAM")
  campaignNamePrefix?: string; // Prefix for auto-generated campaign names
  adGroups: AdGroupConfig[]; // Array of ad groups with products
  defaultAdGroupProducts: string[]; // Products for default ad group
}

/**
 * Non-Integrated RPF Campaign Test Data
 * Organized by environment
 */
interface NonIntegratedRpfTestData {
  happyPath: NonIntegratedRpfCampaignConfig;
  validation: NonIntegratedRpfCampaignConfig;
}

// Environment-specific test data
const testDataByEnvironment: Record<string, NonIntegratedRpfTestData> = {
  qa3: {
    // Happy path scenario with multiple ad groups
    happyPath: {
      templateName: "HTML_RPF_NonIntegrated_Offsite",
      mediaChannel: "NonIntegrated_Offsite_TG",
      campaignNamePrefix: "NonIntegrated_RPF_Campaign",
      adGroups: [
        {
          name: "AdGroup1",
          id: "AdGroupId1",
          products: [
            "NESCAFE CLASICO Dark Roast Instant Coffe",
            "Nescafe Gold Decaf Espresso Intense",
            "NESCAFE CLASICO Colombia - Medium Roast Instant Coffee",
            "Nescafe Gold Blend Decaf Freeze Dried Instant Coffee"
          ]
        }
      ],
      defaultAdGroupProducts: [
        "Nescafe Gold Decaf Espresso Intense"
      ]
    },
    // Validation scenario - minimal data
    validation: {
      templateName: "HTML_RPF_NonIntegrated_Offsite",
      mediaChannel: "NonIntegrated_Offsite_TG",
      campaignNamePrefix: "Validation_Test",
      adGroups: [
        {
          name: "TestAdGroup",
          id: "TestAdGroupId",
          products: [] // Empty for validation test
        }
      ],
      defaultAdGroupProducts: []
    }
  },
  qa1: {
    happyPath: {
      templateName: "HTML_RPF_NonIntegrated_Offsite",
      mediaChannel: "NonIntegrated_Offsite_TG",
      campaignNamePrefix: "NonIntegrated_RPF_Campaign",
      adGroups: [
        {
          name: "AdGroup1",
          id: "AdGroupId1",
          products: [
            "NESCAFE CLASICO Dark Roast Instant Coffe",
            "Nescafe Gold Decaf Espresso Intense",
            "NESCAFE CLASICO Colombia - Medium Roast Instant Coffee",
            "Nescafe Gold Blend Decaf Freeze Dried Instant Coffee"
          ]
        }
      ],
      defaultAdGroupProducts: [
        "Nescafe Gold Decaf Espresso Intense"
      ]
    },
    validation: {
      templateName: "HTML_RPF_NonIntegrated_Offsite",
      mediaChannel: "NonIntegrated_Offsite_TG",
      campaignNamePrefix: "Validation_Test",
      adGroups: [
        {
          name: "TestAdGroup",
          id: "TestAdGroupId",
          products: []
        }
      ],
      defaultAdGroupProducts: []
    }
  },
  qa2: {
    happyPath: {
      templateName: "HTML_RPF_NonIntegrated_Offsite",
      mediaChannel: "NonIntegrated_Offsite_TG",
      campaignNamePrefix: "NonIntegrated_RPF_Campaign",
      adGroups: [
        {
          name: "AdGroup1",
          id: "AdGroupId1",
          products: [
            "NESCAFE CLASICO Dark Roast Instant Coffe",
            "Nescafe Gold Decaf Espresso Intense",
            "NESCAFE CLASICO Colombia - Medium Roast Instant Coffee",
            "Nescafe Gold Blend Decaf Freeze Dried Instant Coffee"
          ]
        }
      ],
      defaultAdGroupProducts: [
        "Nescafe Gold Decaf Espresso Intense"
      ]
    },
    validation: {
      templateName: "HTML_RPF_NonIntegrated_Offsite",
      mediaChannel: "NonIntegrated_Offsite_TG",
      campaignNamePrefix: "Validation_Test",
      adGroups: [
        {
          name: "TestAdGroup",
          id: "TestAdGroupId",
          products: []
        }
      ],
      defaultAdGroupProducts: []
    }
  },
  qa4: {
    happyPath: {
      templateName: "HTML_RPF_NonIntegrated_Offsite",
      mediaChannel: "NonIntegrated_Offsite_TG",
      campaignNamePrefix: "NonIntegrated_RPF_Campaign",
      adGroups: [
        {
          name: "AdGroup1",
          id: "AdGroupId1",
          products: [
            "NESCAFE CLASICO Dark Roast Instant Coffe",
            "Nescafe Gold Decaf Espresso Intense",
            "NESCAFE CLASICO Colombia - Medium Roast Instant Coffee",
            "Nescafe Gold Blend Decaf Freeze Dried Instant Coffee"
          ]
        }
      ],
      defaultAdGroupProducts: [
        "Nescafe Gold Decaf Espresso Intense"
      ]
    },
    validation: {
      templateName: "HTML_RPF_NonIntegrated_Offsite",
      mediaChannel: "NonIntegrated_Offsite_TG",
      campaignNamePrefix: "Validation_Test",
      adGroups: [
        {
          name: "TestAdGroup",
          id: "TestAdGroupId",
          products: []
        }
      ],
      defaultAdGroupProducts: []
    }
  },
  qa5: {
    happyPath: {
      templateName: "HTML_RPF_NonIntegrated_Offsite",
      mediaChannel: "NonIntegrated_Offsite_TG",
      campaignNamePrefix: "NonIntegrated_RPF_Campaign",
      adGroups: [
        {
          name: "AdGroup1",
          id: "AdGroupId1",
          products: [
            "NESCAFE CLASICO Dark Roast Instant Coffe",
            "Nescafe Gold Decaf Espresso Intense",
            "NESCAFE CLASICO Colombia - Medium Roast Instant Coffee",
            "Nescafe Gold Blend Decaf Freeze Dried Instant Coffee"
          ]
        }
      ],
      defaultAdGroupProducts: [
        "Nescafe Gold Decaf Espresso Intense"
      ]
    },
    validation: {
      templateName: "HTML_RPF_NonIntegrated_Offsite",
      mediaChannel: "NonIntegrated_Offsite_TG",
      campaignNamePrefix: "Validation_Test",
      adGroups: [
        {
          name: "TestAdGroup",
          id: "TestAdGroupId",
          products: []
        }
      ],
      defaultAdGroupProducts: []
    }
  }
};

/**
 * Generate unique campaign name with timestamp
 * CRITICAL: Campaign names cannot be reused - must be unique
 * 
 * @param prefix - Prefix for the campaign name (e.g., "RPF Campaign")
 * @returns Unique campaign name with timestamp (e.g., "RPF Campaign 2026-01-28T15-30-45")
 */
export function generateUniqueCampaignName(prefix?: string): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5); // Format: 2026-01-28T15-30-45
  const defaultPrefix = "NonIntegrated_RPF";
  return `${prefix || defaultPrefix}_${timestamp}`;
}

/**
 * Get Non-Integrated RPF campaign test data for current environment
 * Returns configuration for happy path scenario
 * 
 * @param scenario - Test scenario ("happyPath" or "validation")
 * @param envName - Optional environment name (defaults to current environment)
 * @returns NonIntegratedRpfCampaignConfig object
 */
export function getNonIntegratedRpfCampaignData(
  scenario: 'happyPath' | 'validation' = 'happyPath',
  envName?: string
): NonIntegratedRpfCampaignConfig {
  const currentEnv = envName || getCurrentEnvironment();
  const testData = testDataByEnvironment[currentEnv];
  
  if (!testData) {
    console.warn(`⚠️  No test data found for environment: ${currentEnv}. Using QA3 defaults.`);
    const qa3Data = testDataByEnvironment['qa3'];
    if (!qa3Data) {
      throw new Error('QA3 test data not found. This should never happen.');
    }
    return qa3Data[scenario];
  }
  
  return testData[scenario];
}

/**
 * Get all product names for a specific ad group
 * 
 * @param adGroupName - Name of the ad group (e.g., "AdGroup1")
 * @param scenario - Test scenario ("happyPath" or "validation")
 * @param envName - Optional environment name (defaults to current environment)
 * @returns Array of product names
 */
export function getAdGroupProducts(
  adGroupName: string,
  scenario: 'happyPath' | 'validation' = 'happyPath',
  envName?: string
): string[] {
  const config = getNonIntegratedRpfCampaignData(scenario, envName);
  const adGroup = config.adGroups.find(ag => ag.name === adGroupName);
  
  if (!adGroup) {
    console.warn(`⚠️  Ad group "${adGroupName}" not found. Returning empty array.`);
    return [];
  }
  
  return adGroup.products;
}

/**
 * Get default ad group products
 * 
 * @param scenario - Test scenario ("happyPath" or "validation")
 * @param envName - Optional environment name (defaults to current environment)
 * @returns Array of product names for default ad group
 */
export function getDefaultAdGroupProducts(
  scenario: 'happyPath' | 'validation' = 'happyPath',
  envName?: string
): string[] {
  const config = getNonIntegratedRpfCampaignData(scenario, envName);
  return config.defaultAdGroupProducts;
}
