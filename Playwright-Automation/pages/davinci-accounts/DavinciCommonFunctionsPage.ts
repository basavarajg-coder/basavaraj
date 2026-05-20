/**
 * ============================================================================
 * DAVINCI COMMON PAGE
 * ============================================================================
 * Shared page object for common Davinci campaign UI (RPF and Hybrid flows).
 * Contains ONLY locators and wait-for-locator helpers. All interactions
 * (click, fill, etc.) live in davinci-common-functions.actions.ts.
 * ============================================================================
 */

import { Page, Locator } from '@playwright/test';

export class DavinciCommonPage {
  constructor(private readonly page: Page) {}

  /** Expose page for actions (e.g. waitForTimeout, keyboard). */
  get pageRef(): Page {
    return this.page;
  }

  // ---------------------------------------------------------------------------
  // Navigation (Hybrid: Template Library / Campaigns page)
  // ---------------------------------------------------------------------------

  /**
   * Navigate to the Davinci Campaigns page (Template Library dashboard).
   * URL pattern: {baseUrl}/retailmedia/{davinciAccountId}/campaign
   */
  async navigateToCampaignsPage(baseUrl: string, davinciAccountId: string): Promise<void> {
    const url = `${baseUrl.replace(/\/$/, '')}/retailmedia/${davinciAccountId}/campaign`;
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
    await this.page.getByRole('heading', { name: 'Campaigns' }).waitFor({ state: 'visible', timeout: 20000 }).catch(() => {});
    await this.page.waitForTimeout(1000);
  }

  // ---------------------------------------------------------------------------
  // Locators – Campaign wizard (shared)
  // ---------------------------------------------------------------------------

  /** Create Campaign button - data-testid="create-campaign" */
  get createCampaignButton(): Locator {
    return this.page.getByTestId('create-campaign');
  }

  /** Save & Continue button: data-testid first (hybrid), then role (RPF). */
  get saveAndContinueButton(): Locator {
    return this.page.getByTestId('campaign-save-continue-button').or(
      this.page.getByRole('button', { name: /save\s*&\s*continue/i })
    );
  }

  /** Campaign name input: data-testid (hybrid) or role (RPF). */
  get campaignNameInput(): Locator {
    return this.page.getByTestId('campaign-name-input').or(
      this.page.getByRole('textbox', { name: /enter campaign name/i })
    );
  }

  /** Ad group name input by row index (data-testid="adGroupName{index}"). */
  getAdGroupNameInput(index: number): Locator {
    return this.page.getByTestId(`adGroupName${index}`);
  }

  /** Ad group ID input by row index (data-testid="adGroupId{index}"). */
  getAdGroupIdInput(index: number): Locator {
    return this.page.getByTestId(`adGroupId${index}`);
  }

  /** First "Select Product" dropdown on the page. */
  get selectProductDropdownFirst(): Locator {
    return this.page.getByText('Select Product', { exact: true }).first();
  }

  /** "Select Product" in the Default ad group row. */
  get defaultRowSelectProductDropdown(): Locator {
    const defaultRow = this.page.getByText(/Default/i).first().locator('xpath=ancestor::div[1]');
    return defaultRow.getByText('Select Product', { exact: true });
  }

  /** Clone (copy) icon scoped to ad group row at index. */
  getCloneAdGroupRowScopedIcon(index: number): Locator {
    return this.page
      .getByTestId(`adGroupName${index}`)
      .locator('xpath=ancestor::*[.//i[contains(@class,"fa-copy")]][1]')
      .locator('i.fa-copy');
  }

  /** First copy icon on the page (fallback when row-scoped not found). */
  get firstCopyIcon(): Locator {
    return this.page.locator('i.fa-copy, [class*="fa-copy"]').first();
  }

  /** Update button. */
  get updateButton(): Locator {
    return this.page.getByRole('button', { name: /update/i });
  }

  /** Generate Preview button (exact to avoid "Copy All Preview Links"). */
  get generatePreviewButton(): Locator {
    return this.page.getByRole('button', { name: 'Generate Preview', exact: true }).or(
      this.page.getByRole('button', { name: /generate preview/i })
    );
  }

  /** Activate Campaign button. */
  get activateCampaignButton(): Locator {
    return this.page.getByRole('button', { name: /activate campaign/i });
  }

  /** Campaign row in list by campaign name (text). */
  getCampaignRowInList(campaignName: string): Locator {
    return this.page.getByText(campaignName, { exact: false }).first();
  }

  // ---------------------------------------------------------------------------
  // Locators – Hybrid: Template search & selection
  // ---------------------------------------------------------------------------

  /** Search templates input (scoped to data-testid="search-templates"). */
  get searchTemplatesInput(): Locator {
    const searchContainer = this.page.getByTestId('search-templates');
    return searchContainer
      .getByPlaceholder('Search templates...')
      .or(searchContainer.getByRole('textbox', { name: 'Search templates...' }));
  }

  /** Template card by name (div[data-testid^="custom-template-"] containing img with alt=templateName). */
  getTemplateCard(templateName: string): Locator {
    const customTemplates = this.page.getByTestId('custom-templates');
    return customTemplates
      .locator('div[data-testid^="custom-template-"]')
      .filter({ has: this.page.getByRole('img', { name: templateName }) })
      .first();
  }

  // ---------------------------------------------------------------------------
  // Locators – Hybrid: Media channel
  // ---------------------------------------------------------------------------

  /** Media channel selection field (opens dropdown). */
  get mediaChannelSelectField(): Locator {
    return this.page.getByTestId('media-channel-select');
  }

  /** Media channel option by name (data-testid or li with text). */
  getMediaChannelOption(mediaChannelName: string): Locator {
    return this.page.getByTestId(`media-channel-select-${mediaChannelName}`);
  }

  /** Media channel option by text fallback (li matching name). */
  getMediaChannelOptionByText(mediaChannelName: string): Locator {
    const escaped = mediaChannelName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return this.page.locator('li[data-testid^="media-channel-select-"]').filter({ hasText: new RegExp(escaped, 'i') }).first();
  }

  // ---------------------------------------------------------------------------
  // Wait helpers (wait for locator only, no click/fill)
  // ---------------------------------------------------------------------------

  async waitForCreateCampaignButton(timeoutMs: number = 25000): Promise<void> {
    await this.createCampaignButton.waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForSaveAndContinueButton(timeoutMs: number = 15000): Promise<void> {
    await this.saveAndContinueButton.waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForCampaignNameInput(timeoutMs: number = 15000): Promise<void> {
    await this.campaignNameInput.first().waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForAdGroupNameInput(index: number, timeoutMs: number = 15000): Promise<void> {
    await this.getAdGroupNameInput(index).waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForAdGroupIdInput(index: number, timeoutMs: number = 15000): Promise<void> {
    await this.getAdGroupIdInput(index).waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForSelectProductDropdownFirst(timeoutMs: number = 15000): Promise<void> {
    await this.selectProductDropdownFirst.waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForDefaultRowSelectProductDropdown(timeoutMs: number = 15000): Promise<void> {
    await this.defaultRowSelectProductDropdown.waitFor({ state: 'visible', timeout: timeoutMs });
  }

  /**
   * Wait for the dropdown options container (listbox, menu, or div with checkboxes).
   * Returns the container locator for actions to use.
   */
  async waitForDropdownOptionsContainer(timeoutMs: number = 10000): Promise<Locator> {
    const listbox = this.page.getByRole('listbox').first();
    const menu = this.page.getByRole('menu').first();
    if (await listbox.waitFor({ state: 'visible', timeout: 5000 }).then(() => true).catch(() => false)) {
      return listbox;
    }
    if (await menu.waitFor({ state: 'visible', timeout: 5000 }).then(() => true).catch(() => false)) {
      return menu;
    }
    await this.page.getByRole('checkbox').first().waitFor({ state: 'visible', timeout: timeoutMs });
    const firstCheckbox = this.page.getByRole('checkbox').first();
    const container = firstCheckbox.locator(
      'xpath=ancestor::*[(count(descendant::input[@type="checkbox"]) + count(descendant::*[@role="checkbox"])) >= 2][1]'
    );
    return container;
  }

  async waitForCloneAdGroupRowScopedIcon(index: number, timeoutMs: number = 5000): Promise<void> {
    await this.getCloneAdGroupRowScopedIcon(index).waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForFirstCopyIcon(timeoutMs: number = 15000): Promise<void> {
    await this.firstCopyIcon.waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForUpdateButton(timeoutMs: number = 15000): Promise<void> {
    await this.updateButton.first().waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForGeneratePreviewButton(timeoutMs: number = 15000): Promise<void> {
    await this.generatePreviewButton.first().waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForActivateCampaignButton(timeoutMs: number = 15000): Promise<void> {
    await this.activateCampaignButton.first().waitFor({ state: 'visible', timeout: timeoutMs });
  }
  async waitForCampaignInList(campaignName: string, timeoutMs: number = 30000): Promise<void> {
    await this.getCampaignRowInList(campaignName).waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForSearchTemplatesInput(timeoutMs: number = 10000): Promise<void> {
    await this.searchTemplatesInput.first().waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForTemplateCard(templateName: string, timeoutMs: number = 15000): Promise<void> {
    await this.getTemplateCard(templateName).waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async waitForMediaChannelSelectField(timeoutMs: number = 15000): Promise<void> {
    await this.mediaChannelSelectField.waitFor({ state: 'visible', timeout: timeoutMs });
  }
}
