/**
 * ============================================================================
 * CAMPAIGN CREATION HYBRID TEMPLATE TEST DATA - Environment-Specific
 * ============================================================================
 * Test data for DaVinci Hybrid Template campaign creation.
 * All data is read from this file (no Examples table in feature).
 * ============================================================================
 */

import { getCurrentEnvironment } from '../../src/framework/env-loader';

export interface CampaignCreationHybridTemplateConfig {
  hybridTemplateName: string;
  mediaChannel: string;
  campaignNamePrefix: string;
  /** Prefix for ad group names; groups are named {adgroupNamePrefix}1, {adgroupNamePrefix}2, ... */
  adgroupNamePrefix: string;
  /** Number of ad groups to create (e.g. 2 = Ad1, Ad2 + Default). */
  adGroupCount: number;
  /** Number of times to click the clone (copy) icon for the first ad group (e.g. 2 = clone twice). */
  cloneCount: number;
  adgroupName: string; // First ad group: name and ID (e.g. Ad1) – kept for backward compatibility
  adgroup2: string; // Second ad group (e.g. ad2) – kept for backward compatibility
}

const testDataByEnvironment: Record<string, CampaignCreationHybridTemplateConfig> = {
  qa1: {
    hybridTemplateName: 'Hybrid-Template',
    mediaChannel: 'google-ad-TG',
    campaignNamePrefix: 'Hybrid-Campaign',
    adgroupNamePrefix: 'Ad',
    adGroupCount: 3,
    cloneCount: 2,
    adgroupName: 'Ad1',
    adgroup2: 'ad2',
  },
  qa2: {
    hybridTemplateName: 'Hybrid-Template',
    mediaChannel: 'google-ad-TG',
    campaignNamePrefix: 'Hybrid-Campaign',
    adgroupNamePrefix: 'Ad',
    adGroupCount: 3,
    cloneCount: 2,
    adgroupName: 'Ad1',
    adgroup2: 'ad2',
  },
  qa3: {
    hybridTemplateName: 'Hybrid-Template',
    mediaChannel: 'google-ad-TG',
    campaignNamePrefix: 'Hybrid-Campaign',
    adgroupNamePrefix: 'Ad',
    adGroupCount: 3,
    cloneCount: 2,
    adgroupName: 'Ad1',
    adgroup2: 'ad2',
  },
  qa4: {
    hybridTemplateName: 'Hybrid-Template',
    mediaChannel: 'google-ad-TG',
    campaignNamePrefix: 'Hybrid-Campaign',
    adgroupNamePrefix: 'Ad',
    adGroupCount: 3,
    cloneCount: 2,
    adgroupName: 'Ad1',
    adgroup2: 'ad2',
  },
  qa5: {
    hybridTemplateName: 'Hybrid-Template',
    mediaChannel: 'google-ad-TG',
    campaignNamePrefix: 'Hybrid-Campaign',
    adgroupNamePrefix: 'Ad',
    adGroupCount: 3,
    cloneCount: 2,
    adgroupName: 'Ad1',
    adgroup2: 'ad2',
  },
};

/**
 * Get hybrid template campaign test data for the current (or specified) environment.
 */
export function getCampaignCreationHybridTemplateData(envName?: string): CampaignCreationHybridTemplateConfig {
  const currentEnv = envName || getCurrentEnvironment();
  const testData = testDataByEnvironment[currentEnv];

  if (!testData) {
    console.warn(`⚠️  No hybrid template test data for environment: ${currentEnv}. Using qa5 defaults.`);
    const fallback = testDataByEnvironment['qa5'];
    if (!fallback) {
      throw new Error('Hybrid template test data not found for any environment.');
    }
    return fallback;
  }

  return testData;
}
