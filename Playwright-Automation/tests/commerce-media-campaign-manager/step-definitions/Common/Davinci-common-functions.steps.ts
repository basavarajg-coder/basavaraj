/**
 * ============================================================================
 * COMMON DAVINCI CAMPAIGN STEP DEFINITIONS
 * ============================================================================
 * Shared steps for all Davinci campaign flows. Uses DavinciCommonActions
 * and DavinciCommonFunctionsPage so the same implementation is used every time.
 * ============================================================================
 */

import { When, Then } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { expect } from '@playwright/test';
import { DavinciCommonActions } from '../../actions/Common/davinci-common-functions.actions';
import { getCampaignCreationHybridTemplateData } from '../../../../config/test-data/nonInt-HybridCampaign-creation';

declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    generatedCampaignName?: string;
  }
}

/**
 * Get page from Cucumber World. World is typed as object so it accepts Cucumber's this;
 * we read page inside and throw if missing (no unsafe cast at call sites).
 */
function getPage(world: object): Page {
  const w = world as { page?: Page };
  const page = w.page;
  if (page == null) {
    throw new Error('World.page is not set. Ensure browser hooks run before these steps.');
  }
  return page;
}

/** Get campaign name from World (set by earlier steps); default if not set. */
function getCampaignName(world: object): string {
  const w = world as { generatedCampaignName?: string };
  return w.generatedCampaignName ?? 'Template-Test';
}

function getCommonActions(page: Page): DavinciCommonActions {
  return new DavinciCommonActions(page);
}

function getTestData() {
  const data = getCampaignCreationHybridTemplateData();
  if (data == null) {
    throw new Error('Hybrid template test data is not available for the current environment.');
  }
  return data;
}

When('I click "create campaign" button', { timeout: 120000 }, async function () {
  await getCommonActions(getPage(this)).clickCreateCampaign();
});

Then('the Retail Media campaign page should open', { timeout: 15000 }, async function (this: any) {
  // skip if skipLogin is true
  if (this.skipLogin) return;
  const commonActions = getCommonActions(getPage(this));
  await commonActions.verifyRetailMediaCampaignPage();
});

When('I click on create new campaign button', { timeout: 15000 }, async function (this: any) {
  const commonActions = getCommonActions(getPage(this));
  await commonActions.createCampaign();
});

Then('Template Library page should open', { timeout: 20000 }, async function (this: any) {
  const commonActions = getCommonActions(getPage(this));
  await commonActions.waitForTemplateLibraryUrl();
});

When('I click "save & continue" button', { timeout: 60000 }, async function () {
  await getCommonActions(getPage(this)).clickSaveAndContinue();
});

When('I create ad groups from test data', { timeout: 180000 }, async function () {
  const templateData = getTestData();
  const adGroupCount = templateData.adGroupCount ?? 1;
  const adGroupPrefix = templateData.adgroupNamePrefix ?? 'Ad';
  await getCommonActions(getPage(this)).createAdGroups(adGroupCount, adGroupPrefix);
});

When('I click clone icon button of the  adgroup', { timeout: 60000 }, async function () {
  const cloneData = getTestData();
  const cloneLoopCount = cloneData.cloneCount ?? cloneData.adGroupCount ?? 1;
  const cloneDelayMs = 2000;
  await getCommonActions(getPage(this)).cloneAdGroupLoop(cloneLoopCount, 0, cloneDelayMs);
});

When('I enter ad group name and ID for all created ad groups', { timeout: 60000 }, async function () {
  const fillData = getTestData();
  const clonedRowCount = fillData.cloneCount ?? 1;
  const namePrefix = fillData.adgroupNamePrefix ?? 'Ad';
  await getCommonActions(getPage(this)).fillAdGroupNamesAndIdsForClonedRows(clonedRowCount, namePrefix);
});

When('I select creative variant for Default ad group', { timeout: 60000 }, async function () {
  await getCommonActions(getPage(this)).selectCreativeVariantForDefault();
});

When('I click "update" button', { timeout: 20000 }, async function () {
  await getCommonActions(getPage(this)).clickUpdate();
});

When('I click "generate Preview" button', { timeout: 30000 }, async function () {
  await getCommonActions(getPage(this)).clickGeneratePreview();
});

When('I wait for previews to load', { timeout: 60000 }, async function () {
  await getCommonActions(getPage(this)).waitForPreviewsToLoad();
});

When('I click "activate campaign" button', { timeout: 30000 }, async function () {
  await getCommonActions(getPage(this)).clickActivateCampaign();
});

Then('Campaign should be created successfully', async function () {
  const page = getPage(this);
  await page.waitForLoadState('domcontentloaded');
  const campaignUrl = page.url();
  const isOnCampaignPage = campaignUrl.includes('/campaign');
  expect(isOnCampaignPage).toBeTruthy();
});

Then('I should see the campaign in the campaigns listing page', { timeout: 45000 }, async function () {
  const campaignName = getCampaignName(this);
  await getCommonActions(this.page as Page).verifyCampaignInList(campaignName);
});


