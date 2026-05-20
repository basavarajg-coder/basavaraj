/**
 * Create Non-Integrated Hybrid Campaign Actions
 * Uses only DavinciCommonFunctionsPage (DavinciCommonPage) for Hybrid flow.
 */

import { Page } from 'playwright';
import { DavinciCommonPage } from '../../../../../pages/davinci-accounts/DavinciCommonFunctionsPage';
import { getEnvConfig } from '../../../../../src/utils/env-helper';

export class CreateNonintHybridCampaignActions {
  private readonly commonPage: DavinciCommonPage;

  constructor(page: Page) {
    this.commonPage = new DavinciCommonPage(page);
  }

  /**
   * Navigate to the dashboard of Template Library page (Davinci Campaigns page).
   */
  async navigateToDashboardOfTemplateLibraryPage(): Promise<void> {
    const env = getEnvConfig();
    const baseUrl = (env as any).baseUrl as string;
    const davinciAccountId = String((env as any).davinciAccountId ?? '');
    if (!baseUrl || !davinciAccountId) {
      throw new Error('baseUrl and davinciAccountId must be set in environment config');
    }
    await this.commonPage.navigateToCampaignsPage(baseUrl, davinciAccountId);
  }

  async clickSearchTemplatesInput(): Promise<void> {
    await this.commonPage.waitForSearchTemplatesInput();
    await this.commonPage.searchTemplatesInput.first().click();
    await this.commonPage.pageRef.waitForTimeout(300);
  }

  async fillSearchTemplates(templateName: string): Promise<void> {
    await this.commonPage.waitForSearchTemplatesInput();
    await this.commonPage.searchTemplatesInput.first().fill(templateName);
    await this.commonPage.pageRef.waitForTimeout(2000);
  }

  async verifyTemplatePresentInList(templateName: string): Promise<void> {
    await this.commonPage.waitForTemplateCard(templateName);
  }

  async selectTemplateByName(templateName: string): Promise<void> {
    await this.commonPage.waitForTemplateCard(templateName);
    const card = this.commonPage.getTemplateCard(templateName);
    const selectArea = card.locator('[data-testid$="-select"]');
    const hasSelect = await selectArea.count() > 0;
    if (hasSelect) {
      await selectArea.first().click();
    } else {
      await card.click();
    }
    await this.commonPage.pageRef.waitForTimeout(2000);
  }

  async clickMediaChannelSelectionField(): Promise<void> {
    await this.commonPage.waitForMediaChannelSelectField();
    await this.commonPage.mediaChannelSelectField.click();
    await this.commonPage.pageRef.waitForTimeout(1000);
  }

  async selectMediaChannel(mediaChannel: string): Promise<void> {
    const timeout = 15000;
    const byTestId = this.commonPage.getMediaChannelOption(mediaChannel);
    const visible = await byTestId.waitFor({ state: 'visible', timeout }).then(() => true).catch(() => false);
    if (visible) {
      await byTestId.click();
    } else {
      await this.commonPage.getMediaChannelOptionByText(mediaChannel).waitFor({ state: 'visible', timeout });
      await this.commonPage.getMediaChannelOptionByText(mediaChannel).click();
    }
    await this.commonPage.pageRef.waitForTimeout(1000);
  }
}
