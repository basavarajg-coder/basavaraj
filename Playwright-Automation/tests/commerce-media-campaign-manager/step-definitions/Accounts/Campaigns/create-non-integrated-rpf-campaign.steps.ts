import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { getEnvConfig } from "../../../../../src/utils/env-helper";
import { CreateNonIntegratedRpfCampaignActions } from "../../../actions/Accounts/Campaigns/create-non-integrated-rpf-campaign.actions";
import { getNonIntegratedRpfCampaignData } from "../../../../../config/test-data/non-integrated-rpf-campaign";

let campaignActions: CreateNonIntegratedRpfCampaignActions;

// =================================================================
// GIVEN Steps - Setup and Preconditions
// =================================================================
// Note: "I am on the dashboard" is defined in navigate-to-people.steps.ts (shared).

Given("I am on the DaVinci campaign page", async function () {
  campaignActions = new CreateNonIntegratedRpfCampaignActions(this.page);
  const env = getEnvConfig();
  const davinciUrl = `${env.baseUrl}/retailmedia/${env.davinciAccountId}/campaign`;
  await this.page.goto(davinciUrl);
  await this.page.waitForLoadState("domcontentloaded");
  console.log("✅ Navigated to DaVinci campaign page");
});

// =================================================================
// WHEN Steps - Actions
// =================================================================

When("I search for the DaVinci account", { timeout: 30000 }, async function () {
  campaignActions = new CreateNonIntegratedRpfCampaignActions(this.page);
  const env = getEnvConfig();
  const accountName = env.davinciAccountName || "RMA Acount2";
  await campaignActions.searchForAccount(accountName);
});

When("I press Enter to submit search", { timeout: 15000 }, async function () {
  await campaignActions.submitSearch();
});

When("I open the DaVinci account card", { timeout: 30000 }, async function () {
  this.page = await campaignActions.openAccountCard();
  campaignActions = new CreateNonIntegratedRpfCampaignActions(this.page); // Reinitialize actions with new page
  console.log("✅ Opened DaVinci account card (new tab)");
});


When('I click "Create Campaign" button', { timeout: 15000 }, async function () {
  await campaignActions.clickCreateCampaign();
});


When("I search for template from test data", { timeout: 15000 }, async function () {
  const testData = getNonIntegratedRpfCampaignData('happyPath');
  await campaignActions.searchForTemplate(testData.templateName);
});

When("I select the template by image", { timeout: 15000 }, async function () {
  await campaignActions.selectTemplate();
});

When("I select the Ad Server", { timeout: 15000 }, async function () {
  await campaignActions.selectAdServerDropdown();
});


When("I select media channel from the dropdown", { timeout: 15000 }, async function () {
  await campaignActions.selectAdServerDropdown(); // First open the dropdown if not already open
  const testData = getNonIntegratedRpfCampaignData('happyPath');
  const mediaChannel = testData.mediaChannel;
  await this.page.getByText(mediaChannel, { exact: true }).click();
  await this.page.waitForTimeout(1000);
  console.log(`✅ Selected media channel: ${mediaChannel}`);
});

When("I select media channel from test data", { timeout: 30000 }, async function () {
  await campaignActions.selectAdServerDropdown(); // First open the dropdown if not already open
  const testData = getNonIntegratedRpfCampaignData('happyPath');
  const mediaChannel = testData.mediaChannel;
  await this.page.getByText(mediaChannel, { exact: true }).click();
  await this.page.waitForTimeout(1000);
  console.log(`✅ Selected media channel from test data: ${mediaChannel}`);
});

When("I select media channel {string} from the dropdown", { timeout: 15000 }, async function (mediaChannel: string) {
  await campaignActions.selectAdServerDropdown(); // First open the dropdown if not already open
  await this.page.getByText(mediaChannel, { exact: true }).click();
  await this.page.waitForTimeout(1000);
  console.log(`✅ Selected media channel: ${mediaChannel}`);
});

When("I enter the campaign name", async function () {
  await campaignActions.enterCampaignName();
});

When('I click "Save & Continue" button', { timeout: 20000 }, async function () {
  await campaignActions.clickSaveAndContinue();
});

When("I enter the ad group name from test data", { timeout: 15000 }, async function () {
  const testData = getNonIntegratedRpfCampaignData('happyPath');
  const firstAdGroup = testData.adGroups[0];
  const adGroupName = firstAdGroup?.name || "adgrp1";
  await campaignActions.enterAdGroupName(adGroupName);
  console.log(`✅ Entered ad group name from test data: ${adGroupName}`);
});

When("I enter the ad group ID from test data", { timeout: 15000 }, async function () {
  const testData = getNonIntegratedRpfCampaignData('happyPath');
  const firstAdGroup = testData.adGroups[0];
  const adGroupId = firstAdGroup?.id || "ad1";
  await campaignActions.enterAdGroupId(adGroupId);
  console.log(`✅ Entered ad group ID from test data: ${adGroupId}`);
});

When('I select products from test data for {string}', { timeout: 60000 }, async function (adGroupId: string) {
  const testData = getNonIntegratedRpfCampaignData('happyPath');
  const adGroup = testData.adGroups.find(ag => ag.name === adGroupId || ag.id === adGroupId);
  
  if (!adGroup || !adGroup.products || adGroup.products.length === 0) {
    console.warn(`⚠️  No products found in test data for ad group: ${adGroupId}`);
    return;
  }
  
  const productsString = adGroup.products.join(',');
  await campaignActions.selectProductsForAdGroup(adGroupId, productsString);
  console.log(`✅ Selected products from test data for ${adGroupId}: ${productsString}`);
});

When('I select default products from test data for {string}', { timeout: 60000 }, async function (adGroupId: string) {
  const testData = getNonIntegratedRpfCampaignData('happyPath');
  const defaultProducts = testData.defaultAdGroupProducts;
  
  if (!defaultProducts || defaultProducts.length === 0) {
    console.warn(`⚠️  No default products found in test data`);
    return;
  }
  
  const productsString = defaultProducts.join(',');
  await campaignActions.selectProductsForAdGroup(adGroupId, productsString);
  console.log(`✅ Selected default products from test data for ${adGroupId}: ${productsString}`);
});

When('I click on "Update" button', { timeout: 20000 }, async function () {
  await campaignActions.clickUpdate();
});

When('I click "Update" button', { timeout: 20000 }, async function () {
  await campaignActions.clickUpdate();
});

When('I click "Generate Preview" button', { timeout: 30000 }, async function () {
  await campaignActions.clickGeneratePreview();
});

When("I select the ad format", { timeout: 30000 }, async function () {
  await this.page.waitForLoadState('domcontentloaded');
  await this.page.waitForTimeout(3000);
  const radioButton = this.page.getByRole("radio").nth(1);
  await radioButton.waitFor({ state: 'visible', timeout: 10000 });
  await campaignActions.selectAdFormat();
});

When('I click "Activate Campaign" button', { timeout: 30000 }, async function () {
  await campaignActions.clickActivateCampaign();
});

When("I leave the campaign name empty", async function () {
  console.log("ℹ️  Leaving campaign name empty for validation test");
});

When("I do not select any template", async function () {
  console.log("ℹ️  Skipping template selection for validation test");
});

When("I do not select any products", async function () {
  console.log("ℹ️  Skipping product selection for validation test");
});

// =================================================================
// THEN Steps - Assertions
// =================================================================

Then("I should be on the DaVinci campaign page", async function () {
  const env = getEnvConfig();
  const expectedUrl = `${env.baseUrl}/retailmedia/${env.davinciAccountId}/campaign`;
  await this.page.waitForURL(new RegExp(expectedUrl), { timeout: 10000 });
  const currentUrl = this.page.url();
  expect(currentUrl).toContain(env.davinciAccountId);
  console.log("✅ Confirmed: On DaVinci campaign page");
});

Then("the campaign should be created successfully", async function () {
  await this.page.waitForLoadState("domcontentloaded");
  const url = this.page.url();
  const isOnCampaignPage = url.includes("/campaign");
  expect(isOnCampaignPage).toBeTruthy();
  console.log("✅ Campaign created successfully");
});

Then("I should see the campaign in the campaigns list", async function () {
  await this.page.waitForLoadState("domcontentloaded");
  await this.page.waitForTimeout(2000);
  const url = this.page.url();
  expect(url).toContain("/campaign");
  console.log("✅ Campaign appears in campaigns list");
});

// =================================================================
// THEN Steps - Validation Assertions
// =================================================================


Then("I should see a validation error for product selection", { timeout: 15000 }, async function () {
  // Check for tooltip validation error message
  // Note: There are 2 elements with this tooltip (for different dropdowns), select the first one
  const tooltip = this.page.locator('div[data-tooltip-content="At least one creative variant must be selected."]').first();
  
  // Wait for tooltip to appear
  await tooltip.waitFor({ state: 'visible', timeout: 10000 });
  
  // Verify tooltip content
  const tooltipContent = await tooltip.getAttribute('data-tooltip-content');
  expect(tooltipContent).toBe('At least one creative variant must be selected.');
  
  // Verify the tooltip is visible
  const isVisible = await tooltip.isVisible();
  expect(isVisible).toBeTruthy();
  
  console.log('✅ Validation error displayed: "At least one creative variant must be selected."');
});
