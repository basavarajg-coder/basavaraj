import { getCurrentEnvironment } from '../../src/framework/env-loader';

export interface DuplicateMediaChannelConfig {
  existingChannelName: string; 
  channelType: string; 
  adServer: string; 
  campaignActivation: string[]; 
}

interface MediaChannelTestData {
  duplicateMediaChannelExample: DuplicateMediaChannelConfig[];
}

const testDataByEnvironment: Record<string, MediaChannelTestData> = {
  qa1: {
    duplicateMediaChannelExample: [
      {
        existingChannelName: "Duplicate Media Channel 1",
        channelType: "Off-site",
        adServer: "amazonads Amazon",
        campaignActivation: ["Creative Generation"],
      },
      {
        existingChannelName: "Duplicate Media Channel 2",
        channelType: "Off-site",
        adServer: "Google Ad Manager",
        campaignActivation: ["Tag Generation"],
      },
    ],
  },
  qa2: {
    duplicateMediaChannelExample: [
      {
        existingChannelName: "Duplicate Media Channel 1",
        channelType: "Off-site",
        adServer: "amazonads Amazon",
        campaignActivation: ["Creative Generation"],
      },
      {
        existingChannelName: "Duplicate Media Channel 2",
        channelType: "Off-site",
        adServer: "Google Ad Manager",
        campaignActivation: ["Tag Generation"],
      },
    ],
  },
  qa3: {
    duplicateMediaChannelExample: [
      {
        existingChannelName: "Duplicate Media Channel 1",
        channelType: "Off-site",
        adServer: "amazonads Amazon",
        campaignActivation: ["Creative Generation"],
      },
      {
        existingChannelName: "Duplicate Media Channel 2",
        channelType: "Off-site",
        adServer: "Google Ad Manager",
        campaignActivation: ["Tag Generation"],
      },
    ],
  },
  qa4: {
    duplicateMediaChannelExample: [
      {
        existingChannelName: "Duplicate Media Channel 1",
        channelType: "Off-site",
        adServer: "amazonads Amazon",
        campaignActivation: ["Creative Generation"],
      },
      {
        existingChannelName: "Duplicate Media Channel 2",
        channelType: "Off-site",
        adServer: "Google Ad Manager",
        campaignActivation: ["Tag Generation"],
      },
    ],
  },
  qa5: {
    duplicateMediaChannelExample: [
      {
        existingChannelName: "Duplicate Media Channel 1",
        channelType: "Off-site",
        adServer: "amazonads Amazon",
        campaignActivation: ["Creative Generation"],
      },
      {
        existingChannelName: "Duplicate Media Channel 2",
        channelType: "Off-site",
        adServer: "Google Ad Manager",
        campaignActivation: ["Tag Generation"],
      },
    ],
  },
};

export function generateUniqueMediaChannelName(prefix: string): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5); // Format: 2026-01-08T15-30-45
  return `${prefix} ${timestamp}`;
}

export function getDuplicateMediaChannelTestDataArray(envName?: string): DuplicateMediaChannelConfig[] {
  const currentEnv = envName || getCurrentEnvironment();
  const testData = testDataByEnvironment[currentEnv];
  
  if (!testData) {
    console.warn(`⚠️  No test data found for environment: ${currentEnv}. Returning empty array.`);
    return [];
  }
  
  return testData.duplicateMediaChannelExample || [];
}
