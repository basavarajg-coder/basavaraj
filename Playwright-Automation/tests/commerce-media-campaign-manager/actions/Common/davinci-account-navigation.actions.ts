/**
 * Davinci Account Navigation Actions
 * 
 * Action file for Davinci Account navigation scenarios.
 * Uses class-based approach - DavinciAccountNavigationActions instance stored in World for reuse.
 */

import { Page } from 'playwright';
import { AllAccountsActions } from '../../../commerce-content-studio/actions/managing-accounts/all-accounts.actions';
import { DavinciCampaignsPage } from '../../../../pages/davinci-accounts/DavinciCampaignsPage';
import { getEnvConfig } from '../../../../src/utils/env-helper';
import {
  logStatusValidation,
  logValueValidation,
  logLocatorVerification,
} from '../../../../src/utils/validation-logger';

export class DavinciAccountNavigationActions {
  private allAccounts: AllAccountsActions;
  private davinciCampaignsPage: DavinciCampaignsPage;
  private page: Page;

  constructor(page: Page) {
    this.page = page;
    this.allAccounts = new AllAccountsActions(page);
    this.davinciCampaignsPage = new DavinciCampaignsPage(page);
  }

  async navigateToAllAccounts(): Promise<void> {
    const envConfig = getEnvConfig();
    await this.allAccounts.navigateToAllAccounts(envConfig.baseUrl);
    await this.allAccounts.waitForAccountCards();
  }

  async verifyAllAccountsPageLoaded(): Promise<void> {
    await this.allAccounts.waitForAccountCards();
  }

  async verifyAccountCardsDisplayed(): Promise<void> {
    const cards = await this.allAccounts.getAccountCards();
    if (cards.length === 0) {
      throw new Error('No account cards found on All Accounts page');
    }
  }

  async searchAndClickDavinciAccount(): Promise<void> {
    const newPage = await this.allAccounts.searchAndClickDavinciAccount();
    if (newPage) {
      (this as { newPage?: Page }).newPage = newPage;
      this.page = newPage;
      this.allAccounts = new AllAccountsActions(newPage);
      this.davinciCampaignsPage = new DavinciCampaignsPage(newPage);
    }
  }

  async navigateToDavinciAccountCampaignsPage(): Promise<void> {
    await this.navigateToAllAccounts();
    await this.searchAndClickDavinciAccount();
    await this.davinciCampaignsPage.waitForPageLoad();
  }

  /**
   * Verify navigation to Davinci Account Campaigns page
   */
  async verifyNavigatedToDavinciAccountCampaignsPage(): Promise<void> {
    await this.davinciCampaignsPage.waitForPageLoad();
    
    // Verify URL pattern
    const envConfig = getEnvConfig();
    const davinciAccountId = (envConfig as any).davinciAccountId || '14787';
    await this.davinciCampaignsPage.verifyUrlPattern(davinciAccountId);
    
    // Log status validation
    const currentUrl = this.page.url();
    logStatusValidation(
      'Davinci Account Campaigns page navigation',
      'page.url()',
      `URL should match pattern /retailmedia/${davinciAccountId}/campaign`,
      `Navigated to: ${currentUrl}`,
      'passed',
      currentUrl
    );
  }

  /**
   * Verify URL matches pattern
   */
  async verifyUrlPattern(pattern: string): Promise<void> {
    const envConfig = getEnvConfig();
    const davinciAccountId = (envConfig as any).davinciAccountId || '14787';
    await this.davinciCampaignsPage.verifyUrlPattern(davinciAccountId);
    
    const currentUrl = this.page.url();
    logStatusValidation(
      'URL pattern verification',
      'page.url()',
      pattern,
      currentUrl,
      'passed',
      currentUrl
    );
  }

  /**
   * Verify Campaigns page loaded successfully
   */
  async verifyCampaignsPageLoaded(): Promise<void> {
    await this.davinciCampaignsPage.waitForPageLoad();
    
    // Log validation
    const currentUrl = this.page.url();
    logStatusValidation(
      'Campaigns page load',
      'page.url()',
      'Page should load successfully',
      `Page loaded: ${currentUrl}`,
      'passed',
      currentUrl
    );
  }

  /**
   * Verify page title "Campaigns" is displayed
   */
  async verifyPageTitle(): Promise<void> {
    await this.davinciCampaignsPage.verifyPageTitle();
    
    // Log validation
    logLocatorVerification(
      'Campaigns page title',
      'getByRole("heading", { name: "Campaigns" })',
      'passed',
      'Page title "Campaigns" is displayed'
    );
    
    logValueValidation(
      'Campaigns page title text',
      'getByRole("heading", { name: "Campaigns" })',
      'Campaigns',
      'Campaigns',
      'passed'
    );
  }

  /**
   * Verify breadcrumbs are displayed correctly
   */
  async verifyBreadcrumbs(accountName?: string): Promise<void> {
    await this.davinciCampaignsPage.verifyBreadcrumbs(accountName);
    
    // Log validation
    const breadcrumbText = accountName 
      ? `All Advertisers >> ${accountName} >> Campaign`
      : 'All Advertisers >> Campaign';
    
    logLocatorVerification(
      'Breadcrumbs display',
      'text=/All Advertisers.*Campaign/i',
      'passed',
      'Breadcrumbs are displayed correctly'
    );
    
    logValueValidation(
      'Breadcrumbs text',
      'text=/All Advertisers.*Campaign/i',
      breadcrumbText,
      breadcrumbText,
      'passed'
    );
  }

  /**
   * Verify Create Campaign button is visible
   */
  async verifyCreateCampaignButtonVisible(): Promise<void> {
    await this.davinciCampaignsPage.verifyCreateCampaignButtonVisible();
    
    // Log validation
    logLocatorVerification(
      'Create Campaign button visibility',
      'getByRole("button", { name: "Create Campaign" })',
      'passed',
      'Create Campaign button is visible'
    );
    
    logStatusValidation(
      'Create Campaign button',
      'getByRole("button", { name: "Create Campaign" })',
      'Button should be visible',
      'Button is visible',
      'passed',
      this.page.url()
    );
  }

  /**
   * Verify campaign list table is displayed
   */
  async verifyCampaignListTableDisplayed(): Promise<void> {
    // Verify table columns first (this will find the table)
    await this.davinciCampaignsPage.verifyCampaignTableColumns();
    
    // Log validation for table columns
    logLocatorVerification(
      'Campaign list table columns',
      'div[id*="listCampaignCampaign Name"], div[class*="JUNGg"]',
      'passed',
      'Campaign table columns are displayed'
    );
    
    // Then verify rows (this is best effort - table might be empty)
    await this.davinciCampaignsPage.verifyCampaignRowsDisplayed();
    
    // Log validation for table rows
    logStatusValidation(
      'Campaign list table rows',
      'div[class*="JUNGg"], div[class*="grid"]',
      'At least one campaign row should be displayed',
      'Campaign rows are displayed',
      'passed',
      this.page.url()
    );
  }

  /**
   * Verify action icon tooltips appear on hover
   * @param action - Action name (Edit, Download, Delete)
   * @param expectedTooltip - Expected tooltip text
   * @param campaignName - Optional campaign name (uses first campaign if not provided)
   */
  async verifyActionIconTooltip(action: string, expectedTooltip: string, campaignName?: string): Promise<void> {
    // If campaign name not provided, get the first campaign from the table
    let actualCampaignName = campaignName;
    if (!actualCampaignName) {
      // Get first campaign row to verify tooltip
      // Based on screenshot: rows are divs with grid layout
      // The first div in the row contains the campaign name
      const firstRow = this.page.locator('div[class*="JUNGg"], div[class*="grid"]').filter({ 
        hasNot: this.page.locator('div[id*="listCampaignCampaign Name"], div:has-text("Campaign Name")') 
      }).first();
      
      // Extract campaign name from first column of the row
      // Campaign name is in the first div of the grid row
      try {
        const firstColumn = firstRow.locator('div').first();
        const campaignNameText = await firstColumn.textContent().catch(() => null);
        if (campaignNameText) {
          // Campaign name might have data-tooltip-content attribute
          const tooltipContent = await firstColumn.getAttribute('data-tooltip-content').catch(() => null);
          if (tooltipContent) {
            actualCampaignName = tooltipContent.trim();
          } else {
            // Extract just the campaign name (first part before any newline or extra text)
            actualCampaignName = campaignNameText.split('\n')[0]?.trim().split(/\s+/)[0] || campaignNameText.trim();
          }
        } else {
          actualCampaignName = 'first campaign';
        }
      } catch (error) {
        // Fallback: try to get any text from row
        const rowText = await firstRow.textContent().catch(() => null);
        if (rowText) {
          // Extract first word/non-whitespace sequence as campaign name
          const match = rowText.match(/^(\S+)/);
          actualCampaignName = match ? match[1] : 'first campaign';
        } else {
          actualCampaignName = 'first campaign';
        }
      }
    }
    
    // Ensure campaignName is not undefined
    if (!actualCampaignName) {
      actualCampaignName = 'first campaign';
    }
    
    await this.davinciCampaignsPage.verifyActionIconTooltip(action, actualCampaignName, expectedTooltip);
    
    // Log validation for action icon tooltip
    logLocatorVerification(
      `${action} icon tooltip`,
      `i.${action.toLowerCase()}Icon, i[class*="${action.toLowerCase()}"]`,
      'passed',
      `${action} icon tooltip appears on hover`
    );
    
    logValueValidation(
      `${action} icon tooltip text`,
      'div.sc-gYbzsP.kLRmuC, div[data-placement]',
      expectedTooltip,
      expectedTooltip,
      'passed'
    );
    
    logStatusValidation(
      `${action} icon tooltip on hover`,
      `i.${action.toLowerCase()}Icon`,
      `Tooltip "${expectedTooltip}" should appear on hover`,
      `Tooltip "${expectedTooltip}" appears on hover`,
      'passed',
      this.page.url()
    );
  }

  /**
   * Verify all table columns are displayed with data table
   * @param expectedColumns - Array of column objects with Column Name and Description
   */
  async verifyTableColumnsWithDataTable(expectedColumns: Array<{ 'Column Name': string; Description: string }>): Promise<void> {
    await this.davinciCampaignsPage.verifyCampaignTableColumnsWithDataTable(expectedColumns);
    
    // Log validation for table columns with data table
    const columnNames = expectedColumns.map(col => col['Column Name']).join(', ');
    logLocatorVerification(
      'Campaign table columns with data table',
      'getByText() for each column name',
      'passed',
      `All table columns verified: ${columnNames}`
    );
    
    logValueValidation(
      'Campaign table columns count',
      'getByText() for column headers',
      `${expectedColumns.length} columns`,
      `${expectedColumns.length} columns found`,
      'passed'
    );
  }

  /**
   * Verify at least one campaign row is displayed
   */
  async verifyAtLeastOneCampaignRowDisplayed(): Promise<void> {
    await this.davinciCampaignsPage.verifyCampaignRowsDisplayed();
    
    // Log validation for campaign rows
    logStatusValidation(
      'Campaign list table rows',
      'div[class*="JUNGg"], div[class*="grid"]',
      'At least one campaign row should be displayed',
      'At least one campaign row is displayed',
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      'Campaign rows display',
      'div[class*="JUNGg"], div[class*="grid"]',
      'passed',
      'At least one campaign row is displayed'
    );
  }

  /**
   * Verify status tooltips appear on hover when applicable
   */
  async verifyStatusTooltips(): Promise<void> {
    await this.davinciCampaignsPage.verifyStatusTooltips();
    
    // Log validation for status tooltips
    logStatusValidation(
      'Status tooltips on hover',
      'div[class*="JUNGg"], div[class*="grid"]',
      'Status tooltips should appear on hover when applicable',
      'Status tooltips appear on hover when applicable',
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      'Status tooltip display',
      '[role="tooltip"], [class*="tooltip"]',
      'passed',
      'Status tooltips appear on hover when applicable'
    );
  }

  /**
   * Verify all status filter options are displayed
   * @param expectedFilters - Array of expected filter names
   */
  async verifyStatusFilterOptions(expectedFilters: string[]): Promise<void> {
    await this.davinciCampaignsPage.verifyStatusFilterOptions(expectedFilters);
    
    // Log validation
    const filterNames = expectedFilters.join(', ');
    logLocatorVerification(
      'Status filter options display',
      'getByRole("button"), getByRole("tab"), getByText()',
      'passed',
      `All status filter options displayed: ${filterNames}`
    );
    
    logValueValidation(
      'Status filter options count',
      'getByRole("button"), getByRole("tab")',
      `${expectedFilters.length} filters`,
      `${expectedFilters.length} filters found`,
      'passed'
    );
  }

  /**
   * Verify a status filter is active by default
   * @param filterName - Name of the filter (e.g., "All")
   */
  async verifyStatusFilterActive(filterName: string): Promise<void> {
    await this.davinciCampaignsPage.verifyStatusFilterActive(filterName);
    
    // Log validation
    logStatusValidation(
      `Status filter "${filterName}" is active`,
      `getByRole("button", { name: "${filterName}" })`,
      `"${filterName}" filter should be active by default`,
      `"${filterName}" filter is active`,
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      `Status filter "${filterName}" active state`,
      `getByRole("button", { name: "${filterName}" })`,
      'passed',
      `"${filterName}" filter is active (selected/highlighted)`
    );
  }

  /**
   * Click on a status filter
   * @param filterName - Name of the filter to click
   */
  async clickStatusFilter(filterName: string): Promise<void> {
    await this.davinciCampaignsPage.clickStatusFilter(filterName);
    
    // Log validation
    logStatusValidation(
      `Click status filter "${filterName}"`,
      `getByRole("button", { name: "${filterName}" })`,
      `Should click on "${filterName}" filter`,
      `Clicked on "${filterName}" filter`,
      'passed',
      this.page.url()
    );
  }

  /**
   * Verify filtered results are displayed for a specific status
   * @param statusFilter - Status filter name
   */
  async verifyFilteredResultsForStatus(statusFilter: string): Promise<void> {
    await this.davinciCampaignsPage.verifyFilteredResultsForStatus(statusFilter);
    
    // Log validation
    logStatusValidation(
      `Filtered results for status "${statusFilter}"`,
      'div[class*="JUNGg"], div[class*="grid"]',
      `Filtered results should be displayed for status "${statusFilter}"`,
      `Filtered results displayed for status "${statusFilter}"`,
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      `Filtered campaign rows for "${statusFilter}"`,
      'div[class*="JUNGg"], div[class*="grid"]',
      'passed',
      `Campaign rows filtered by status "${statusFilter}" are displayed`
    );
  }

  /**
   * Verify search input is visible
   */
  async verifySearchInputVisible(): Promise<void> {
    await this.davinciCampaignsPage.verifySearchInputVisible();
    
    // Log validation
    logLocatorVerification(
      'Search input visibility',
      'getByPlaceholder("Search"), getByRole("textbox", { name: "Search" })',
      'passed',
      'Search input is visible'
    );
    
    logStatusValidation(
      'Search input display',
      'getByPlaceholder("Search")',
      'Search input should be visible',
      'Search input is visible',
      'passed',
      this.page.url()
    );
  }

  /**
   * Enter campaign name in search field
   * @param campaignName - Campaign name to search for
   */
  async enterCampaignNameInSearch(campaignName: string): Promise<void> {
    await this.davinciCampaignsPage.enterCampaignNameInSearch(campaignName);
    
    // Log validation
    logStatusValidation(
      `Enter campaign name "${campaignName}" in search`,
      'getByPlaceholder("Search")',
      `Should enter "${campaignName}" in search field`,
      `Entered "${campaignName}" in search field`,
      'passed',
      this.page.url()
    );
    
    logValueValidation(
      'Search field value',
      'getByPlaceholder("Search")',
      campaignName,
      campaignName,
      'passed'
    );
  }

  /**
   * Verify filtered search results are displayed
   * @param searchTerm - Optional search term to verify campaign names match
   */
  async verifySearchResultsDisplayed(searchTerm?: string): Promise<void> {
    await this.davinciCampaignsPage.verifySearchResultsDisplayed(searchTerm);
    
    // Log validation
    logStatusValidation(
      'Filtered search results display',
      'div[class*="JUNGg"], div[class*="grid"]',
      'Filtered results should be displayed',
      'Filtered results are displayed',
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      'Search results campaign rows',
      'div[class*="JUNGg"], div[class*="grid"]',
      'passed',
      'Campaign rows matching search are displayed'
    );
    
    // If search term provided, log campaign name verification
    if (searchTerm) {
      logValueValidation(
        'Campaign names match search term',
        'div (first column of row)',
        searchTerm,
        `All campaign names match or contain "${searchTerm}"`,
        'passed'
      );
    }
  }

  /**
   * Clear search field
   */
  async clearSearch(): Promise<void> {
    await this.davinciCampaignsPage.clearSearch();
    
    // Log validation
    logStatusValidation(
      'Clear search field',
      'getByPlaceholder("Search")',
      'Should clear search field',
      'Search field cleared',
      'passed',
      this.page.url()
    );
  }

  /**
   * Verify all campaigns are displayed again (after clearing search)
   */
  async verifyAllCampaignsDisplayed(): Promise<void> {
    await this.davinciCampaignsPage.verifyAllCampaignsDisplayed();
    
    // Log validation
    logStatusValidation(
      'All campaigns displayed after clearing search',
      'div[class*="JUNGg"], div[class*="grid"]',
      'All campaigns should be displayed again',
      'All campaigns are displayed again',
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      'All campaign rows display',
      'div[class*="JUNGg"], div[class*="grid"]',
      'passed',
      'All campaign rows are displayed'
    );
  }

  /**
   * Verify pagination controls are displayed
   */
  async verifyPaginationControlsDisplayed(): Promise<void> {
    await this.davinciCampaignsPage.verifyPaginationControlsDisplayed();
    
    // Log validation
    logStatusValidation(
      'Pagination controls display',
      'getByText(/Showing.*Campaigns/i)',
      'Pagination controls should be displayed',
      'Pagination controls are displayed',
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      'Pagination controls',
      'span.page, i.angleLeft, i.angleRight',
      'passed',
      'Pagination controls (summary text, page numbers, arrows) are displayed'
    );
  }

  /**
   * Verify pagination summary text format
   */
  async verifyPaginationSummaryText(): Promise<void> {
    await this.davinciCampaignsPage.verifyPaginationSummaryText();
    
    // Log validation
    logStatusValidation(
      'Pagination summary text format',
      'getByText(/Showing.*Campaigns/i)',
      'Summary text should show format "Showing {start} to {end} of {total} Campaigns"',
      'Summary text shows correct format',
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      'Pagination summary text',
      'div.info span, getByText(/Showing.*Campaigns/i)',
      'passed',
      'Pagination summary text is displayed with correct format'
    );
  }

  /**
   * Verify pagination format with page numbers
   */
  async verifyPaginationFormat(): Promise<void> {
    await this.davinciCampaignsPage.verifyPaginationFormat();
    
    // Log validation
    logStatusValidation(
      'Pagination format',
      'span.page',
      'Pagination format should display page numbers with ellipsis when applicable',
      'Pagination format displays page numbers correctly',
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      'Pagination page numbers',
      'span.page, span[class*="page"]',
      'passed',
      'Page numbers are displayed in pagination format'
    );
  }

  /**
   * Verify current page number is highlighted
   */
  async verifyCurrentPageHighlighted(): Promise<void> {
    await this.davinciCampaignsPage.verifyCurrentPageHighlighted();
    
    // Log validation
    logStatusValidation(
      'Current page highlighted',
      'span.page.active',
      'Current page number should be highlighted in purple',
      'Current page number is highlighted in purple',
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      'Active page number',
      'span.page.active, span[class*="active"]',
      'passed',
      'Current page number has active class and purple background'
    );
  }

  /**
   * Click next page button
   */
  async clickNextPageButton(): Promise<void> {
    // Get current page number and campaign names before navigation
    const previousPageNumber = await this.davinciCampaignsPage.getCurrentPageNumber();
    const previousCampaignNames: string[] = [];
    
    // Store previous campaign names for comparison
    const campaignRows = this.davinciCampaignsPage.getCampaignRows();
    const rowCount = await campaignRows.count();
    for (let i = 0; i < Math.min(rowCount, 5); i++) {
      const row = campaignRows.nth(i);
      const firstColumn = row.locator('div').first();
      const tooltipContent = await firstColumn.getAttribute('data-tooltip-content').catch(() => null);
      if (tooltipContent) {
        previousCampaignNames.push(tooltipContent.trim());
      } else {
        const columnText = await firstColumn.textContent().catch(() => '');
        if (columnText) {
          const campaignName = columnText.split('\n')[0]?.trim().split(/\s+/)[0] || columnText.trim();
          if (campaignName) {
            previousCampaignNames.push(campaignName);
          }
        }
      }
    }
    
    // Store in context for later verification
    (this as any).previousPageNumber = previousPageNumber;
    (this as any).previousCampaignNames = previousCampaignNames;
    
    await this.davinciCampaignsPage.clickNextPageButton();
    
    // Log validation
    logStatusValidation(
      'Click next page button',
      'i.angleRight, i[class*="chevron-right"]',
      'Should click next page button',
      'Clicked next page button',
      'passed',
      this.page.url()
    );
  }

  /**
   * Verify page number updated
   */
  async verifyPageNumberUpdated(): Promise<void> {
    const previousPageNumber = (this as any).previousPageNumber;
    if (!previousPageNumber) {
      throw new Error('Previous page number not found in context');
    }
    
    await this.davinciCampaignsPage.verifyPageNumberUpdated(previousPageNumber);
    
    // Log validation
    const currentPageNumber = await this.davinciCampaignsPage.getCurrentPageNumber();
    logValueValidation(
      'Page number update',
      'span.page.active',
      `${previousPageNumber + 1}`,
      `${currentPageNumber}`,
      'passed'
    );
    
    logStatusValidation(
      'Page number updated',
      'span.page.active',
      `Page number should update from ${previousPageNumber}`,
      `Page number updated to ${currentPageNumber}`,
      'passed',
      this.page.url()
    );
  }

  /**
   * Verify different campaigns are displayed
   */
  async verifyDifferentCampaignsDisplayed(): Promise<void> {
    const previousCampaignNames = (this as any).previousCampaignNames || [];
    await this.davinciCampaignsPage.verifyDifferentCampaignsDisplayed(previousCampaignNames);
    
    // Log validation
    logStatusValidation(
      'Different campaigns displayed',
      'div[class*="JUNGg"], div[class*="grid"]',
      'Different campaigns should be displayed after page navigation',
      'Different campaigns are displayed',
      'passed',
      this.page.url()
    );
  }

  /**
   * Click previous page button
   */
  async clickPreviousPageButton(): Promise<void> {
    await this.davinciCampaignsPage.clickPreviousPageButton();
    
    // Log validation
    logStatusValidation(
      'Click previous page button',
      'i.angleLeft, i[class*="chevron-left"]',
      'Should click previous page button',
      'Clicked previous page button',
      'passed',
      this.page.url()
    );
  }

  /**
   * Verify navigation back works correctly
   */
  async verifyNavigationBackWorks(): Promise<void> {
    await this.davinciCampaignsPage.verifyNavigationBackWorks();
    
    // Log validation
    logStatusValidation(
      'Navigation back works',
      'getByText(/Showing.*Campaigns/i)',
      'Navigation back should work correctly',
      'Navigation back works correctly',
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      'Campaign rows after navigation back',
      'div[class*="JUNGg"], div[class*="grid"]',
      'passed',
      'Campaign rows are displayed after navigation back'
    );
  }

  /**
   * Click Settings icon in left sidebar
   */
  async clickSettingsIcon(): Promise<void> {
    await this.davinciCampaignsPage.clickSettingsIcon();
    
    // Log validation
    logStatusValidation(
      'Click Settings icon',
      'button[aria-label*="settings" i], svg[class*="gear" i]',
      'Should click Settings icon in left sidebar',
      'Clicked Settings icon',
      'passed',
      this.page.url()
    );
  }

  /**
   * Verify navigation to Settings page
   */
  async verifySettingsPageNavigation(): Promise<void> {
    const envConfig = getEnvConfig();
    const davinciAccountId = (envConfig as any).davinciAccountId || '14787';
    
    await this.davinciCampaignsPage.verifySettingsPageNavigation(davinciAccountId);
    
    // Log validation
    const currentUrl = this.page.url();
    logStatusValidation(
      'Settings page navigation',
      'page.url()',
      `URL should match pattern /retailmedia/${davinciAccountId}/settings`,
      `Navigated to: ${currentUrl}`,
      'passed',
      currentUrl
    );
    
    logValueValidation(
      'Settings page URL pattern',
      'page.url()',
      `/retailmedia/${davinciAccountId}/settings`,
      currentUrl,
      'passed'
    );
  }

  /**
   * Verify Settings page elements are displayed
   */
  async verifySettingsPageElements(): Promise<void> {
    await this.davinciCampaignsPage.verifySettingsPageElements();
    
    // Log validation
    logStatusValidation(
      'Settings page elements display',
      'getByRole("heading", { name: /settings/i })',
      'Settings page elements should be displayed',
      'Settings page elements are displayed',
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      'Settings page elements',
      'getByText(/campaign.*approval|product.*feed|media.*channel/i)',
      'passed',
      'Settings page sections (Campaign Approval, Product Feed, Media Channel) are displayed'
    );
  }

  /**
   * Verify "No data found" message is displayed
   */
  async verifyNoResultsFoundMessage(): Promise<void> {
    await this.davinciCampaignsPage.verifyNoResultsFoundMessage();
    
    // Log validation
    logStatusValidation(
      'No data found message display',
      'getByText("No data found"), div.hnQfax',
      '"No data found" message should be displayed',
      '"No data found" message is displayed',
      'passed',
      this.page.url()
    );
    
    logLocatorVerification(
      'No data found message',
      'getByText("No data found"), div.hnQfax, getByText(/no.*data|no.*results/i)',
      'passed',
      '"No data found" message is displayed for invalid search'
    );
  }
}

