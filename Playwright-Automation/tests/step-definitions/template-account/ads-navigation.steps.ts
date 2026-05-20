/**
 * ============================================================================
 * TEMPLATE ACCOUNT ADS NAVIGATION STEP DEFINITIONS
 * ============================================================================
 * Step definitions for Template Account Ads page navigation scenarios.
 * ============================================================================
 */

import { When, Then } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { AdsNavigationActions } from '../../actions/template-account/ads-navigation.actions';

// Extend Cucumber World to store AdsNavigationActions instance
declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    adsNavigationActions?: AdsNavigationActions;
    adCount?: number; // Store ad count for verification
    initialCreativeAssetSourceState?: boolean; // Store initial checkbox state
  }
}

/**
 * Get or create AdsNavigationActions instance
 * Reuses instance from World if exists, otherwise creates new one
 */
function getAdsNavigationActions(world: any): AdsNavigationActions {
  if (!world.page) {
    throw new Error('Page is not available in world context');
  }
  if (!world.adsNavigationActions) {
    world.adsNavigationActions = new AdsNavigationActions(world.page);
  }
  return world.adsNavigationActions;
}

// Navigation steps
// Note: "I navigate to Template Account" step is defined in step-definitions/common/navigation.steps.ts
// to avoid ambiguity with asset-sources step definitions

// When('I navigate to Ads page', { timeout: 60000 }, async function () {
//   // Check if we're using existing authentication state
//   // If skipLogin is true, we're already on the Ads page (target page)
//   if (this.skipLogin) {
//     const currentUrl = this.page.url();
//     // Check if we're already on Ads page
//     if (currentUrl.includes('/ads')) {
//       console.log('⏭️ Skipping Ads page navigation - already on Ads page');
//       console.log(`📍 Current URL: ${currentUrl}`);
//       return; // Already on target page
//     }
//   }
  
//   // Normal flow: Navigate to Ads page
//   const actions = getAdsNavigationActions(this);
//   await actions.navigateToAdsPage();
// });

// Verification steps
Then('I should be on Ads page', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyOnAdsPage();
});

Then('page heading should contain {string}', { timeout: 60000 }, async function (text: string) {
  const actions = getAdsNavigationActions(this);
  await actions.verifyPageHeadingContains(text);
});

Then('Create Ad button should be visible', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyCreateAdButtonVisible();
});

Then('page heading should be displayed', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyPageHeadingDisplayed();
});

Then('page description should be displayed', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyPageDescriptionDisplayed();
});

Then('ads list should be loaded', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyAdsListLoaded();
});

// Create Ad button steps
When('I click Create new Ad button', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.clickCreateNewAdButton();
});

Then('I should be on Create Ad page', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyOnCreateAdPage();
});

Then('Banner ad unit type should be selected', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyBannerAdUnitTypeSelected();
});

// Ads list functionality steps
When('I search for ads with term {string}', { timeout: 60000 }, async function (searchTerm: string) {
  const actions = getAdsNavigationActions(this);
  await actions.searchAds(searchTerm);
});

Then('search should be executed', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifySearchExecuted();
});

Then('ads list should be accessible', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyAdsListAccessible();
});

Then('if ads exist, list should show ad information', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyAdsListShowsInformation();
});

When('I get ad count', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  const count = await actions.getAdCount();
  this.adCount = count; // Store in world context
});

Then('ad count should be a number', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  const count = this.adCount as number;
  await actions.verifyAdCountIsNumber(count);
});

Then('ad count should be greater than or equal to zero', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  const count = this.adCount as number;
  await actions.verifyAdCountGreaterThanOrEqualZero(count);
});

When('I change display options to {string} items per page', { timeout: 60000 }, async function (itemsPerPage: string) {
  const actions = getAdsNavigationActions(this);
  await actions.changeDisplayOptions(parseInt(itemsPerPage, 10));
});

Then('display options should be updated', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyDisplayOptionsUpdated();
});

// Ad unit type selection steps
When('I select ad unit type {string}', { timeout: 60000 }, async function (adUnitType: string) {
  const actions = getAdsNavigationActions(this);
  await actions.selectAdUnitType(adUnitType as 'Banner' | 'Video' | 'Mobile' | 'Social' | 'Native');
});

Then('{string} ad unit type should be selected', { timeout: 60000 }, async function (adUnitType: string) {
  const actions = getAdsNavigationActions(this);
  await actions.verifyAdUnitTypeSelected(adUnitType as 'Banner' | 'Video' | 'Mobile' | 'Social' | 'Native');
});

Then('URL should contain {string}', { timeout: 60000 }, async function (text: string) {
  const actions = getAdsNavigationActions(this);
  await actions.verifyUrlContains(text);
});

// Studio selection steps
When('I verify studio {string} is visible', { timeout: 60000 }, async function (studio: string) {
  const actions = getAdsNavigationActions(this);
  await actions.verifyStudioVisible(studio as 'Dynamic Canvas Studio' | 'Creative Design Studio');
});

When('I select studio {string}', { timeout: 60000 }, async function (studio: string) {
  const actions = getAdsNavigationActions(this);
  await actions.selectStudio(studio as 'Dynamic Canvas Studio' | 'Creative Design Studio');
});

Then('studio selection should be successful', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyStudioSelectionSuccessful();
});

When('I wait for page to load after studio selection', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.waitForPageLoadAfterStudioSelection();
});

// Creative Master steps
Then('Creative Master section should be visible', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyCreativeMasterSectionVisible();
});

When('I search for Creative Master with term {string}', { timeout: 60000 }, async function (searchTerm: string) {
  const actions = getAdsNavigationActions(this);
  await actions.searchCreativeMaster(searchTerm);
});

Then('search input should be functional', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifySearchInputFunctional();
});

When('I click Select Master button', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.clickSelectMasterButton();
});

Then('button click should be successful', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyButtonClickSuccessful();
});

// Creative Asset Source steps
When('I enable Creative Asset Source checkbox', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.enableCreativeAssetSource();
});

Then('Creative Asset Source checkbox should be enabled', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyCreativeAssetSourceEnabled();
});

When('I disable Creative Asset Source checkbox', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.disableCreativeAssetSource();
});

Then('Creative Asset Source checkbox should be disabled', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.verifyCreativeAssetSourceDisabled();
});

When('I get initial Creative Asset Source checkbox state', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  const initialState = await actions.getInitialCreativeAssetSourceState();
  this.initialCreativeAssetSourceState = initialState;
});

When('I toggle Creative Asset Source checkbox', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  const initialState = this.initialCreativeAssetSourceState as boolean;
  await actions.toggleCreativeAssetSource(initialState);
});

Then('Creative Asset Source checkbox state should be changed', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  const initialState = this.initialCreativeAssetSourceState as boolean;
  await actions.verifyCreativeAssetSourceStateChanged(initialState);
});

// Cancel ad creation steps
When('I click Cancel button', { timeout: 60000 }, async function () {
  const actions = getAdsNavigationActions(this);
  await actions.clickCancel();
});

Then('URL should not contain {string}', { timeout: 60000 }, async function (text: string) {
  const actions = getAdsNavigationActions(this);
  await actions.verifyUrlNotContains(text);
});

