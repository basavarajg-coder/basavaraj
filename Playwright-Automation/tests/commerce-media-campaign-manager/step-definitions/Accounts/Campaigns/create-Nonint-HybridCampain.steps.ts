/**
 * Create Non-Integrated Hybrid Campaign Step Definitions
 * All scenario data is taken from config/test-data/campaign-creation-hybrid-template.ts.
 */

import { Given, When } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { CreateNonintHybridCampaignActions } from '../../../actions/Accounts/Campaigns/create-Nonint-HybridCampain.actions';
import { DavinciCommonActions } from '../../../actions/Common/davinci-common-functions.actions';
import { getCampaignCreationHybridTemplateData } from '../../../../../config/test-data/nonInt-HybridCampaign-creation';

declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    createNonintHybridCampaignActions?: CreateNonintHybridCampaignActions;
    generatedCampaignName?: string;
  }
}

function getActions(world: any): CreateNonintHybridCampaignActions {
  if (!world.createNonintHybridCampaignActions) {
    world.createNonintHybridCampaignActions = new CreateNonintHybridCampaignActions(world.page);
  }
  return world.createNonintHybridCampaignActions;
}

function getTestData() {
  return getCampaignCreationHybridTemplateData();
}

Given('I am on the dashboard of Template Library page', { timeout: 60000 }, async function () {
  console.log('[Hybrid Step] Given I am on the dashboard of Template Library page');
  const actions = getActions(this);
  await actions.navigateToDashboardOfTemplateLibraryPage();
  console.log('[Hybrid Step] ✅ Navigated to Template Library dashboard');
});

When('I search for Hybrid template from test data', { timeout: 60000 }, async function () {
  console.log('[Hybrid Step] When I search for Hybrid template from test data');
  const data = getTestData();
  const actions = getActions(this);
  await actions.clickSearchTemplatesInput();
  await actions.fillSearchTemplates(data.hybridTemplateName);
  await actions.verifyTemplatePresentInList(data.hybridTemplateName);
  console.log('[Hybrid Step] ✅ Hybrid template search and verification done');
});

When('I select the Hybrid template from test data', { timeout: 60000 }, async function () {
  console.log('[Hybrid Step] When I select the Hybrid template from test data');
  const data = getTestData();
  const actions = getActions(this);
  await actions.selectTemplateByName(data.hybridTemplateName);
  console.log('[Hybrid Step] ✅ Hybrid template selected');
});

When('I select Media Channel from test data', { timeout: 60000 }, async function () {
  console.log('[Hybrid Step] When I select Media Channel from test data');
  const data = getTestData();
  const actions = getActions(this);
  await actions.clickMediaChannelSelectionField();
  await actions.selectMediaChannel(data.mediaChannel);
  console.log('[Hybrid Step] ✅ Media channel selected:', data.mediaChannel);
});

When('I enter the campaign name from test data', { timeout: 60000 }, async function () {
  console.log('[Hybrid Step] When I enter the campaign name from test data');
  const data = getTestData();
  const commonActions = new DavinciCommonActions(this.page as Page);
  const uniqueName = await commonActions.enterCampaignName(data.campaignNamePrefix, true);
  this.generatedCampaignName = uniqueName;
  console.log('[Hybrid Step] ✅ Campaign name entered:', uniqueName);
});


