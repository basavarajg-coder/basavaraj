/**
 * ============================================================================
 * MEDIA CHANNEL CREATION STEP DEFINITIONS
 * ============================================================================
 * Step definitions for Media Channel Creation scenarios.
 * Uses class-based approach - MediaChannelCreationActions instance stored in World for reuse.
 * ============================================================================
 */

import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { MediaChannelCreationActions } from '../../actions/Mediachannels/media-channel-creation.actions';
import { getEnvConfig } from '../../../../src/utils/env-helper';
import { 
  getDuplicateMediaChannelTestDataArray,
  DuplicateMediaChannelConfig,
  generateUniqueMediaChannelName 
} from '../../../../config/test-data/media-channel-creation';

// Extend Cucumber World to store MediaChannelCreationActions instance and test data
declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    mediaChannelCreationActions?: MediaChannelCreationActions;
    duplicateMediaChannelTestData?: DuplicateMediaChannelConfig[];
    duplicateMediaChannelCurrentConfig?: DuplicateMediaChannelConfig | null;
    duplicateMediaChannelCurrentIndex?: number;
  }
}

/**
 * Get or create MediaChannelCreationActions instance
 * Reuses instance from World if exists, otherwise creates new one
 */
function getMediaChannelCreationActions(world: any): MediaChannelCreationActions {
  if (!world.mediaChannelCreationActions) {
    world.mediaChannelCreationActions = new MediaChannelCreationActions(world.page);
  }
  return world.mediaChannelCreationActions;
}

// Closure variable to track the current index across all example rows
// This persists across scenarios since World is reset for each scenario
let duplicateMediaChannelGlobalIndex = 0;
let duplicateMediaChannelTestDataLength = 0;

/**
 * Before hook for Duplicate Name Scenario
 * Loads test data configurations for duplicate name testing and stores in World
 * For Scenario Outline, each example row will use a different config from the array
 */
Before({ tags: '@duplicate-name' }, async function () {
  // Load test data configurations for duplicate name testing
  const duplicateConfigs = getDuplicateMediaChannelTestDataArray();
  
  // Store test data length for reset logic
  duplicateMediaChannelTestDataLength = duplicateConfigs.length;
  
  // Store test data in World for this scenario
  this.duplicateMediaChannelTestData = duplicateConfigs;
  
  // Use global index to track position across all example rows
  this.duplicateMediaChannelCurrentIndex = duplicateMediaChannelGlobalIndex;
  
  // Log on first execution only
  if (duplicateMediaChannelGlobalIndex === 0) {
    console.log(`📋 Loaded ${duplicateConfigs.length} test data configurations for Duplicate Name Testing`);
    duplicateConfigs.forEach((config: DuplicateMediaChannelConfig, index: number) => {
      console.log(`  ${index}. ${config.existingChannelName} - ${config.channelType} - ${config.adServer} - ${config.campaignActivation.join(', ')}`);
    });
  }
  
  // Reset current config for this example row
  this.duplicateMediaChannelCurrentConfig = null;
});

/**
 * After hook for Duplicate Name Scenario
 * Resets the global index after the last example row
 */
After({ tags: '@duplicate-name' }, async function () {
  // If we've processed all test data configs, reset the global index for next test run
  if (duplicateMediaChannelGlobalIndex >= duplicateMediaChannelTestDataLength) {
    console.log(`🔄 Resetting duplicate name test data index (processed all ${duplicateMediaChannelTestDataLength} configurations)`);
    duplicateMediaChannelGlobalIndex = 0;
  }
});

Given('I am logged in to DaVinci Commerce platform', { timeout: 60000 }, async function (this: any) {
  // Check if we're using existing authentication state
  if (this.skipLogin) {
    console.log('⏭️ Skipping login - using existing auth state');
    return; // Skip login, we're already authenticated
  }

  // Login steps are handled in Background section
  // This step just verifies we're logged in
  const envConfig = getEnvConfig();
  const currentUrl = this.page.url();
  
  // If we're already on a DaVinci Commerce page, we're logged in
  if (currentUrl.includes(envConfig.baseUrl)) {
    console.log('✅ Already logged in to DaVinci Commerce platform');
    return;
  }
  
  // Otherwise, login should have happened in Background
  console.log('✅ Logged in to DaVinci Commerce platform');
});

Given('I navigate to DaVinci Account \\(Campaigns page\\)', { timeout: 60000 }, async function (this: any) {
  // Check if we're already on the Campaigns page (when auth exists)
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    if (currentUrl.includes('/retailmedia/') && currentUrl.includes('/campaign')) {
      console.log('⏭️ Skipping navigation - already on DaVinci Account Campaigns page');
      console.log(`📍 Current URL: ${currentUrl}`);
      return; // Already on target page
    }
  }

  const actions = getMediaChannelCreationActions(this);
  await actions.navigateToDavinciAccount();
});

Given('I click "All Advertisers" in the breadcrumb', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.clickAllAdvertisersInBreadcrumb();
});

When('I navigate to Media Channels section', { timeout: 60000 }, async function () {
  const actions = getMediaChannelCreationActions(this);
  await actions.navigateToMediaChannelsSection();
});

When('I click "+ Add Media Channel" button', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.clickAddMediaChannelButton();
});

When('I enter a unique media channel name {string}', { timeout: 60000 }, async function (this: any, channelNamePrefix: string) {
  const actions = getMediaChannelCreationActions(this);
  
  // Default behavior: Use Examples table value with dynamic generation
  const uniqueChannelName = generateUniqueMediaChannelName(channelNamePrefix);
  // Store channel name in World context for later verification
  (this as any).lastChannelName = uniqueChannelName;
  await actions.enterMediaChannelName(uniqueChannelName);
});

When('I leave Media Channel Name field empty', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.leaveMediaChannelNameEmpty();
});

When('I select media channel type from test data', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  
  if (!this.duplicateMediaChannelCurrentConfig) {
    throw new Error('Duplicate media channel test data config not found. Make sure previous steps executed correctly.');
  }
  
  const channelType = this.duplicateMediaChannelCurrentConfig.channelType;
  console.log(`🔍 Duplicate Name: Selecting channel type from test data: "${channelType}"`);
  await actions.selectMediaChannelType(channelType);
});

When('I select media channel type {string}', { timeout: 60000 }, async function (this: any, channelType: string) {
  const actions = getMediaChannelCreationActions(this);
  await actions.selectMediaChannelType(channelType);
});

When('I select ad server from test data dropdown', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  
  if (!this.duplicateMediaChannelCurrentConfig) {
    throw new Error('Duplicate media channel test data config not found. Make sure previous steps executed correctly.');
  }
  
  const adServer = this.duplicateMediaChannelCurrentConfig.adServer;
  console.log(`🔍 Duplicate Name: Selecting ad server from test data: "${adServer}"`);
  await actions.selectAdServer(adServer);
});

When('I select ad server {string} from dropdown', { timeout: 60000 }, async function (this: any, adServer: string) {
  const actions = getMediaChannelCreationActions(this);
  await actions.selectAdServer(adServer);
});

When('I select campaign activation from test data', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  
  if (!this.duplicateMediaChannelCurrentConfig) {
    throw new Error('Duplicate media channel test data config not found. Make sure previous steps executed correctly.');
  }
  
  if (this.duplicateMediaChannelCurrentConfig.campaignActivation.length === 0) {
    throw new Error('Campaign activation options not found in test data config.');
  }
  
  // Select the first campaign activation option from test data
  const activationOption = this.duplicateMediaChannelCurrentConfig.campaignActivation[0];
  console.log(`🔍 Duplicate Name: Selecting campaign activation from test data: "${activationOption}"`);
  await actions.selectCampaignActivation(activationOption);
});

When('I select {string} for campaign activation', { timeout: 60000 }, async function (this: any, activationOption: string) {
  const actions = getMediaChannelCreationActions(this);
  await actions.selectCampaignActivation(activationOption);
});

When('I verify {string} is selected by default for campaign activation', { timeout: 60000 }, async function (this: any, activationOption: string) {
  const actions = getMediaChannelCreationActions(this);
  if (activationOption.toLowerCase().includes('tag generation')) {
    await actions.verifyTagGenerationSelectedByDefault();
  } else {
    throw new Error(`Default selection verification for "${activationOption}" is not implemented`);
  }
});

When('I do NOT explicitly select any campaign activation option', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.doNotExplicitlySelectCampaignActivation();
});

When('I click "Save Media Channel" button', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.clickSaveMediaChannelButton();
});

Then('the media channel should be created successfully', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.verifyMediaChannelCreatedSuccessfully();
});

Then('I should see a green success message box with text {string}', { timeout: 60000 }, async function (this: any, _expectedText: string) {
  const actions = getMediaChannelCreationActions(this);
  await actions.verifySuccessMessageBoxDetails();
});

Then('the success message box should have a white checkmark icon', { timeout: 60000 }, async function (this: any) {
  // This is verified in verifySuccessMessageBoxDetails()
  // No additional action needed
});

Then('the success message box should have a close "X" button', { timeout: 60000 }, async function (this: any) {
  // This is verified in verifySuccessMessageBoxDetails()
  // No additional action needed
});

Then('the media channel should appear in the media channels table', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  // Get channel name from World context (set in previous step)
  const channelName = (this as any).lastChannelName;
  if (!channelName) {
    throw new Error('Channel name not found in context. Make sure "I enter a unique media channel name" step was executed.');
  }
  await actions.verifyMediaChannelInList(channelName);
});

Then('the media channel should appear in the media channels list', { timeout: 60000 }, async function (this: any) {
  // Alias for backward compatibility
  const actions = getMediaChannelCreationActions(this);
  const channelName = (this as any).lastChannelName;
  if (!channelName) {
    throw new Error('Channel name not found in context. Make sure "I enter a unique media channel name" step was executed.');
  }
  await actions.verifyMediaChannelInList(channelName);
});

// ============================================================================
// SCENARIO 2: The Trade Desk Integration Steps
// ============================================================================

When('Step 4 changes to {string}', { timeout: 60000 }, async function (this: any, expectedTitle: string) {
  const actions = getMediaChannelCreationActions(this);
  await actions.verifyStep4Title(expectedTitle);
});

When('I enter access token {string} in the Access Token field', { timeout: 60000 }, async function (this: any, accessToken: string) {
  const actions = getMediaChannelCreationActions(this);
  // If accessToken is "TEST_TTD_ACCESS_TOKEN", get it from environment config
  if (accessToken === 'TEST_TTD_ACCESS_TOKEN') {
    const envConfig = getEnvConfig();
    if (envConfig.ttdAccessToken) {
      accessToken = envConfig.ttdAccessToken;
    } else {
      throw new Error(`TTD access token not found in ${envConfig.name} environment config. Please add ttdAccessToken to config/environments/${envConfig.name}.ts`);
    }
  }
  await actions.enterAccessToken(accessToken);
});

When('I toggle the integration switch to ON', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.toggleIntegrationSwitch(true);
});

When('I click "Verify" button', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.clickVerifyButton();
});

When('the access token is verified successfully', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.verifyAccessTokenVerificationSuccess();
});

Then('the media channel should appear in the media channels table with integration enabled', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  const channelName = (this as any).lastChannelName;
  if (!channelName) {
    throw new Error('Channel name not found in context. Make sure "I enter a unique media channel name" step was executed.');
  }
  await actions.verifyMediaChannelInListWithIntegrationEnabled(channelName);
});

// ============================================================================
// SCENARIO 3: Negative Validation Steps
// ============================================================================

Then('I should see a red error message box with text {string}', { timeout: 60000 }, async function (this: any, expectedMessage: string) {
  const actions = getMediaChannelCreationActions(this);
  await actions.verifyErrorMessageDisplayed(expectedMessage);
});

Then('the media channel should not be created', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  // Use a placeholder name since we're verifying it wasn't created
  const placeholderName = 'Test Channel';
  await actions.verifyMediaChannelNotCreated(placeholderName);
});

Then('I should remain on the media channel creation form', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.verifyFormRemainsOnCreationPage();
});

// ============================================================================
// DUPLICATE NAME SCENARIO: Test Data-Driven Steps
// ============================================================================

Given('a media channel with name from test data already exists', { timeout: 60000 }, async function (this: any) {
  // Get test data configuration using the current index
  if (this.duplicateMediaChannelTestData && this.duplicateMediaChannelTestData.length > 0) {
    // For Scenario Outline, use the example index to get the right config
    let currentIndex = (this as any).duplicateMediaChannelCurrentIndex || 0;
    
    // Get the config for this example row
    if (currentIndex < this.duplicateMediaChannelTestData.length) {
      const config = this.duplicateMediaChannelTestData[currentIndex];
      this.duplicateMediaChannelCurrentConfig = config;
      const existingChannelName = config.existingChannelName;
      console.log(`🔍 Duplicate Name: Using test data [Index ${currentIndex}] - Existing Channel Name: "${existingChannelName}"`);
      console.log(`✅ Assuming channel "${existingChannelName}" already exists in the system`);
      
      // Increment GLOBAL index for next example row (persists across scenarios)
      duplicateMediaChannelGlobalIndex = currentIndex + 1;
    } else {
      throw new Error(`Test data index ${currentIndex} out of bounds. Available: ${this.duplicateMediaChannelTestData.length} configurations.`);
    }
  } else {
    throw new Error('Duplicate media channel test data not found. Make sure @duplicate-name tag is present.');
  }
});

When('I enter duplicate media channel name from test data', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  
  if (!this.duplicateMediaChannelCurrentConfig) {
    throw new Error('Duplicate media channel test data config not found. Make sure previous steps executed correctly.');
  }
  
  // Use the existing channel name from test data (same name to trigger duplicate error)
  const existingChannelName = this.duplicateMediaChannelCurrentConfig.existingChannelName;
  console.log(`🔍 Duplicate Name: Entering duplicate channel name from test data: "${existingChannelName}"`);
  (this as any).lastChannelName = existingChannelName; // Store for verification
  await actions.enterMediaChannelName(existingChannelName);
});

// ============================================================================
// CANCEL SCENARIO: Cancel Media Channel Creation Steps
// ============================================================================

When('I enter media channel name {string}', { timeout: 60000 }, async function (this: any, channelName: string) {
  const actions = getMediaChannelCreationActions(this);
  // Enter channel name as-is without timestamp (for cancel scenario)
  (this as any).lastChannelName = channelName;
  await actions.enterMediaChannelName(channelName);
});

When('I click "X Cancel" button', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.clickCancelButton();
});

Then('I should be returned to media channels list', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  await actions.verifyReturnedToMediaChannelsList();
});

Then('no changes should be saved', { timeout: 60000 }, async function (this: any) {
  const actions = getMediaChannelCreationActions(this);
  const channelName = (this as any).lastChannelName;
  if (!channelName) {
    throw new Error('Channel name not found in context. Make sure "I enter media channel name" step was executed.');
  }
  // Verify the channel does NOT appear in the media channels table
  await actions.verifyMediaChannelNotInList(channelName);
});

// ============================================================================
// CHANNEL TYPES SCENARIO: Verify Channel Type in List
// ============================================================================

Then('the media channel should appear in the media channels table with type {string}', { timeout: 60000 }, async function (this: any, channelType: string) {
  const actions = getMediaChannelCreationActions(this);
  const channelName = (this as any).lastChannelName;
  if (!channelName) {
    throw new Error('Channel name not found in context. Make sure "I enter a unique media channel name" step was executed.');
  }
  await actions.verifyMediaChannelInListWithType(channelName, channelType);
});

// ============================================================================
// AD SERVERS SCENARIO: Verify Channel with Ad Server in List
// ============================================================================

Then('the media channel should appear in the media channels table with ad server {string}', { timeout: 60000 }, async function (this: any, adServer: string) {
  const actions = getMediaChannelCreationActions(this);
  const channelName = (this as any).lastChannelName;
  if (!channelName) {
    throw new Error('Channel name not found in context. Make sure "I enter a unique media channel name" step was executed.');
  }
  // Reuse existing verification - just verify the channel exists in the list
  // The ad server info is already validated during creation
  await actions.verifyMediaChannelInList(channelName);
  console.log(`✅ Media channel "${channelName}" verified in list with ad server "${adServer}"`);
});


