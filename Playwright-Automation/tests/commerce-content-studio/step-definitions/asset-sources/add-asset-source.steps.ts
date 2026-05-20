/**
 * Asset Source Step Definitions
 * 
 * Step definitions for Asset Source feature files.
 * Maps Gherkin steps to action methods.
 */

import { When, Then } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { AddAssetSourceActions } from '../../actions/asset-sources/add-asset-source.actions';

declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    addAssetSourceActions?: AddAssetSourceActions;
    serviceName?: string;
  }
}

function getAddAssetSourceActions(world: any): AddAssetSourceActions {
  if (!world.addAssetSourceActions) {
    world.addAssetSourceActions = new AddAssetSourceActions(world.page);
  }
  return world.addAssetSourceActions;
}

// Navigation steps
// Note: "I navigate to Template Account" step is defined in step-definitions/common/navigation.steps.ts
// to avoid ambiguity with template-account step definitions

When('I navigate to Assets menu', { timeout: 60000 }, async function () {
  // Check if we're using existing authentication state
  // If skipLogin is true, we're already on the Assets page (target page)
  // Note: Assets page URL format is: manageAssets.php?id=... (not /assets)
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    if (currentUrl.includes('/assets') || currentUrl.includes('manageAssets')) {
      console.log('⏭️ Skipping Assets menu navigation - already on Assets page');
      console.log(`📍 Current URL: ${currentUrl}`);
      return; // Already on target page
    }
  }
  
  // Normal flow: Navigate to Assets menu
  const actions = getAddAssetSourceActions(this);
  await actions.navigateToAssetsMenu();
});

When('I click Add Asset Source button', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.clickAddAssetSourceButton();
});

Then('the Add Asset Source form should be visible', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.verifyAddAssetSourceFormVisible();
});

// Form interaction steps
When('I fill service name {string}', { timeout: 60000 }, async function (serviceName: string) {
  // Replace <timestamp> placeholder with actual timestamp if present
  const processedServiceName = serviceName.replace('<timestamp>', Date.now().toString());
  this.serviceName = processedServiceName;
  const actions = getAddAssetSourceActions(this);
  await actions.fillServiceName(processedServiceName);
});

When('I select Feed type', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.selectFeedType();
});

When('I select Google Sheets protocol', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.selectGoogleSheetsProtocol();
});

When('I fill Google Sheets URL {string}', { timeout: 60000 }, async function (url: string) {
  const actions = getAddAssetSourceActions(this);
  await actions.fillGoogleSheetsUrl(url);
});

When('I click Continue button', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.clickContinueButton();
});

When('I map columns:', { timeout: 120000 }, async function (dataTable: any) {
  const actions = getAddAssetSourceActions(this);
  await actions.mapColumnsFromTable(dataTable);
});

When('I click Save button', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.clickSaveButton();
});

// Verification steps
Then('success message should be displayed', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.verifySuccessMessageDisplayed();
});

Then('asset source {string} should appear in Asset Sources list', { timeout: 60000 }, async function (serviceName: string) {
  // Use stored service name if available (with timestamp), otherwise use provided name
  const serviceNameToVerify = this.serviceName || serviceName.replace('<timestamp>', Date.now().toString());
  const actions = getAddAssetSourceActions(this);
  await actions.verifyAssetSourceAppearsInList(serviceNameToVerify);
});

// Archive / Unarchive steps (async: archived list may take up to 2-3 min to update)
When('I click archive asset source button for {string}', { timeout: 60000 }, async function (serviceName: string) {
  const actions = getAddAssetSourceActions(this);
  await actions.clickArchiveAssetSourceButton(serviceName);
});

When('I confirm the archive in the confirmation dialog', { timeout: 15000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.confirmArchiveInDialog();
});

When('I click OK in the confirmation dialog', { timeout: 15000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.clickOkInConfirmationDialog();
});

When('I open the Archived Asset Source tab', { timeout: 15000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.openArchivedAssetSourceTab();
});

Then('asset source {string} should appear in Archived Asset Sources list', { timeout: 200000 }, async function (serviceName: string) {
  const serviceNameToVerify = this.serviceName || serviceName.replace('<timestamp>', Date.now().toString());
  const actions = getAddAssetSourceActions(this);
  await actions.verifyAssetSourceAppearsInArchivedList(serviceNameToVerify);
});

When('I click unarchive asset source button for {string} in Archived Asset Source tab', { timeout: 60000 }, async function (serviceName: string) {
  const actions = getAddAssetSourceActions(this);
  await actions.clickUnarchiveAssetSourceButton(serviceName);
});

When('I confirm the unarchive in the confirmation dialog', { timeout: 15000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.confirmUnarchiveInDialog();
});

When('I open the Asset Source tab', { timeout: 15000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.openAssetSourceTab();
});

// Validation error steps
Then('validation error should be displayed for service name', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.verifyValidationErrorForServiceName();
});

Then('validation error should be displayed for Google Sheets URL', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.verifyValidationErrorForGoogleSheetsUrl();
});

Then('validation error should be displayed for invalid Google Sheets URL format', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.verifyValidationErrorForInvalidUrlFormat();
});

// Upload mode steps
When('I upload file {string}', { timeout: 60000 }, async function (filePath: string) {
  const actions = getAddAssetSourceActions(this);
  await actions.uploadFile(filePath);
});

When('I select update mode {string}', { timeout: 60000 }, async function (mode: string) {
  const actions = getAddAssetSourceActions(this);
  await actions.selectUpdateMode(mode as 'Replace' | 'Append');
});

When('I check First Row is Title checkbox', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.checkFirstRowIsTitle();
});

When('I click Create & Validate button', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.clickCreateAndValidate();
});

// Geo Feed steps
When('I select Feed mode', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.selectMode('Feed');
});

When('I enable Geo Feed checkbox', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.enableGeoFeed();
});

When('I disable Geo Feed checkbox', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.disableGeoFeed();
});

Then('Latitude and Longitude columns should be enabled', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.verifyLatitudeAndLongitudeColumnsEnabled();
});

Then('Latitude and Longitude columns should be disabled', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.verifyLatitudeAndLongitudeColumnsDisabled();
});

// Validation error steps for upload mode
Then('validation error should be displayed for asset source name', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.verifyValidationErrorForAssetSourceName();
});

Then('validation error should be displayed for missing file', { timeout: 60000 }, async function () {
  const actions = getAddAssetSourceActions(this);
  await actions.verifyValidationErrorForMissingFile();
});

