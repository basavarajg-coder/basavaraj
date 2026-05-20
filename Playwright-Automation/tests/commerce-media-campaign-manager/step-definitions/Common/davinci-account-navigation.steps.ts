/**
 * Davinci Account Navigation Step Definitions
 * 
 * Step definitions for Davinci Account navigation scenarios.
 * Uses class-based approach - DavinciAccountNavigationActions instance stored in World for reuse.
 */

import { When, Then } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { DavinciAccountNavigationActions } from '../../actions/Common/davinci-account-navigation.actions';

// Extend Cucumber World to store DavinciAccountNavigationActions instance
declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    davinciAccountNavigationActions?: DavinciAccountNavigationActions;
  }
}

/**
 * Get or create DavinciAccountNavigationActions instance
 * Reuses instance from World if exists, otherwise creates new one
 */
function getDavinciAccountNavigationActions(world: any): DavinciAccountNavigationActions {
  if (!world.davinciAccountNavigationActions) {
    world.davinciAccountNavigationActions = new DavinciAccountNavigationActions(world.page);
  }
  return world.davinciAccountNavigationActions;
}

// Note: "I navigate to the All Accounts page", "the All Accounts page should load successfully", 
// and "account cards should be displayed" are already defined in manage-accounts.steps.ts
// They are reused here

// Note: "I click the search button" is already defined in manage-accounts.steps.ts and can be reused

When('I search for Davinci Account using account name from config', { timeout: 60000 }, async function () {
  // Check if we're already on the Campaigns page (when auth exists)
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    if (currentUrl.includes('/retailmedia/') && currentUrl.includes('/campaign')) {
      console.log('⏭️ Skipping search - already on Davinci Campaigns page');
      console.log(`📍 Current URL: ${currentUrl}`);
      return; // Already on target page
    }
  }
  
  // This step is combined with clicking search button and locating card
  // The actual search, card location, and icon click are all done in searchAndClickDavinciAccount method
  // This step is kept for clarity in feature file but doesn't need to do anything
  // as the next step "I click highlighted icon on Davinci Account card" will handle everything
});

When('I locate Davinci Account card using account ID from config', { timeout: 60000 }, async function () {
  // Check if we're already on the Campaigns page (when auth exists)
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    if (currentUrl.includes('/retailmedia/') && currentUrl.includes('/campaign')) {
      console.log('⏭️ Skipping card location - already on Davinci Campaigns page');
      return; // Already on target page
    }
  }
  
  // Card location is handled in searchAndClickDavinciAccount method
  // This step is kept for clarity in feature file but doesn't need to do anything
});

When('I click highlighted icon on Davinci Account card', { timeout: 60000 }, async function () {
  // Check if we're already on the Campaigns page (when auth exists)
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    if (currentUrl.includes('/retailmedia/') && currentUrl.includes('/campaign')) {
      console.log('⏭️ Skipping icon click - already on Davinci Campaigns page');
      console.log(`📍 Current URL: ${currentUrl}`);
      return; // Already on target page
    }
  }
  
  // This step performs the complete flow: search, locate card, and click highlighted icon
  // NOTE: The highlighted icon opens in a new tab, so we need to switch to it
  const actions = getDavinciAccountNavigationActions(this);
  await actions.searchAndClickDavinciAccount();
  
  // If a new page was opened, switch to it in World context
  const newPage = (actions as any).newPage;
  if (newPage && newPage !== this.page) {
    // Close the old page (All Accounts page) if needed
    // Actually, we should keep both pages open, but switch our reference
    this.page = newPage;
    // Update actions with new page
    (this as any).davinciAccountNavigationActions = new DavinciAccountNavigationActions(newPage);
  }
});

Then('I should be navigated to Davinci Account Campaigns page', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyNavigatedToDavinciAccountCampaignsPage();
});

Then('the URL should match pattern {string}', { timeout: 60000 }, async function (pattern: string) {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyUrlPattern(pattern);
});

When('I navigate to Davinci Account Campaigns page', { timeout: 60000 }, async function () {
  // Check if we're using existing authentication state
  // If skipLogin is true, we're already on the Campaigns page (navigated by Before hook)
  if (this.skipLogin) {
    const currentUrl = this.page.url();
    if (currentUrl.includes('/retailmedia/') && currentUrl.includes('/campaign')) {
      console.log('⏭️ Skipping Davinci Account Campaigns page navigation - already on target page');
      console.log(`📍 Current URL: ${currentUrl}`);
      return; // Already on target page
    }
  }
  
  // Normal flow: Navigate via All Accounts page → search → click highlighted icon
  // This happens when auth doesn't exist (skipLogin is false)
  console.log('🔄 Navigating to Davinci Account Campaigns page via All Accounts page...');
  const actions = getDavinciAccountNavigationActions(this);
  await actions.navigateToDavinciAccountCampaignsPage();
});

Then('the Campaigns page should load successfully', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyCampaignsPageLoaded();
});

Then('the page title {string} should be displayed', { timeout: 60000 }, async function (_title: string) {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyPageTitle();
});

Then('breadcrumbs should be displayed correctly', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyBreadcrumbs();
});

Then('the Create Campaign button should be visible', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyCreateCampaignButtonVisible();
});

Then('the campaign list table should be displayed', { timeout: 90000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyCampaignListTableDisplayed();
});

Then('action icon tooltips should appear on hover:', { timeout: 60000 }, async function (dataTable: any) {
  const actions = getDavinciAccountNavigationActions(this);
  const rows = dataTable.hashes();
  
  for (const row of rows) {
    const action = row['Action'];
    const expectedTooltip = row['Tooltip Text'];
    
    // For Download action, the tooltip can have two different messages:
    // - "Download Tag/Creative Assets" (when enabled)
    // - "No Tag/Creative Assets available to download. Please activate the Campaign to generate Tag/Creative Assets." (when disabled)
    // The page object verification method will handle both cases automatically
    
    // Verify tooltip (campaign name will be determined automatically from first row)
    await actions.verifyActionIconTooltip(action, expectedTooltip);
  }
});

Then('all table columns should be displayed:', { timeout: 60000 }, async function (dataTable: any) {
  const actions = getDavinciAccountNavigationActions(this);
  const expectedColumns = dataTable.hashes();
  await actions.verifyTableColumnsWithDataTable(expectedColumns);
});

Then('at least one campaign row should be displayed', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyAtLeastOneCampaignRowDisplayed();
});

Then('status tooltips should appear on hover when applicable', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyStatusTooltips();
});

Then('all status filter options should be displayed: Draft, Activated, In-Progress, Failed, Examine, Ended, All', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  const expectedFilters = ['Draft', 'Activated', 'In-Progress', 'Failed', 'Examine', 'Ended', 'All'];
  await actions.verifyStatusFilterOptions(expectedFilters);
});

Then('the {string} filter should be active by default', { timeout: 60000 }, async function (filterName: string) {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyStatusFilterActive(filterName);
});

When('I click on status filter {string}', { timeout: 60000 }, async function (filterName: string) {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.clickStatusFilter(filterName);
});

Then('filtered results should be displayed for status {string}', { timeout: 60000 }, async function (statusFilter: string) {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyFilteredResultsForStatus(statusFilter);
});

Then('the search input should be visible', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifySearchInputVisible();
});

When('I enter campaign name {string} in search field', { timeout: 60000 }, async function (campaignName: string) {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.enterCampaignNameInSearch(campaignName);
  // Store campaign name in context for verification
  (this as any).searchedCampaignName = campaignName;
});

When('I enter non-existent campaign name {string} in search field', { timeout: 60000 }, async function (campaignName: string) {
  // Reuse the same action as regular campaign name search
  const actions = getDavinciAccountNavigationActions(this);
  await actions.enterCampaignNameInSearch(campaignName);
  // Store campaign name in context for verification
  (this as any).searchedCampaignName = campaignName;
});

Then('filtered results should be displayed for campaign search', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  // Get the searched campaign name from context
  const searchedCampaignName = (this as any).searchedCampaignName;
  await actions.verifySearchResultsDisplayed(searchedCampaignName);
});

When('I clear the campaign search', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.clearSearch();
});

Then('all campaigns should be displayed again', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyAllCampaignsDisplayed();
});

Then('pagination controls should be displayed', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyPaginationControlsDisplayed();
});

Then('pagination summary text should show correct count in format {string}', { timeout: 60000 }, async function (_format: string) {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyPaginationSummaryText();
});

Then('pagination format should display page numbers with ellipsis when applicable', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyPaginationFormat();
});

Then('current page number should be highlighted in purple', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyCurrentPageHighlighted();
});

When('I click next page button', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.clickNextPageButton();
});

Then('page number should update', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyPageNumberUpdated();
});

Then('different campaigns should be displayed', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyDifferentCampaignsDisplayed();
});

When('I click previous page button', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.clickPreviousPageButton();
});

Then('navigation back should work correctly', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifyNavigationBackWorks();
});

When('I click Settings icon in left sidebar', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.clickSettingsIcon();
});

Then('I should be navigated to Settings page', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifySettingsPageNavigation();
});

Then('Settings page elements should be displayed', { timeout: 60000 }, async function () {
  const actions = getDavinciAccountNavigationActions(this);
  await actions.verifySettingsPageElements();
});

Then('{string} message should be displayed', { timeout: 60000 }, async function (message: string) {
  // This step handles "No data found" message verification
  // Remove quotes from message if present
  const cleanMessage = message.replace(/^["']|["']$/g, '').toLowerCase();
  
  if (cleanMessage === 'no data found' || cleanMessage === 'no results found') {
    const actions = getDavinciAccountNavigationActions(this);
    await actions.verifyNoResultsFoundMessage();
  } else {
    throw new Error(`Unsupported message verification: "${message}"`);
  }
});

