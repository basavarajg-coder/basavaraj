/**
 * ============================================================================
 * DAVINCI COMMON ACTIONS
 * ============================================================================
 * Shared actions for Davinci campaign flows (RPF and Hybrid).
 * Uses DavinciCommonFunctionsPage (locators + wait only); all interactions here.
 * ============================================================================
 */

import { Page } from '@playwright/test';
import { DavinciCommonPage } from '../../../../pages/davinci-accounts/DavinciCommonFunctionsPage';

export class DavinciCommonActions {
  private readonly commonPage: DavinciCommonPage;

  constructor(page: Page) {
    this.commonPage = new DavinciCommonPage(page);
  }

  /** Dismiss any open dropdown/tooltip so it does not intercept clicks. */
  private async dismissOpenDropdown(): Promise<void> {
    await this.commonPage.pageRef.keyboard.press('Escape');
    await this.commonPage.pageRef.waitForTimeout(400);
    await this.commonPage.pageRef.keyboard.press('Escape');
    await this.commonPage.pageRef.waitForTimeout(400);
    await this.commonPage.pageRef.mouse.click(10, 10);
    await this.commonPage.pageRef.waitForTimeout(500);
    console.log('Dropdown dismissed');
  }

  async clickCreateCampaign(): Promise<void> {
    await this.commonPage.waitForCreateCampaignButton();
    await this.commonPage.createCampaignButton.click();
    await this.commonPage.pageRef.waitForTimeout(1000);
    console.log('Create campaign clicked');
  }

  async verifyRetailMediaCampaignPage(): Promise<void> {
    const url = this.commonPage.pageRef.url();
    if (!url.includes('retailmedia')) {
      throw new Error(`URL does not contain "retailmedia": ${url}`);
    }
    if (!url.includes('campaign')) {
      throw new Error(`URL does not contain "campaign": ${url}`);
    }
  }

  async createCampaign(): Promise<void> {
    await this.commonPage.createCampaignButton.click();
  }

  async waitForTemplateLibraryUrl(): Promise<void> {
    await this.commonPage.pageRef.waitForURL((u) => u.pathname.includes('/campaign/new/templates'), { timeout: 15000 });
    const url = this.commonPage.pageRef.url();
    if (!url.includes('/campaign/new/templates')) {
      throw new Error(`Expected template library URL containing /campaign/new/templates, got: ${url}`);
    }
  }

  async clickSaveAndContinue(): Promise<void> {
    await this.commonPage.waitForSaveAndContinueButton();
    await this.commonPage.saveAndContinueButton.click();
    await this.commonPage.pageRef.waitForLoadState('domcontentloaded').catch(() => {});
    await this.commonPage.pageRef.waitForTimeout(2000);
    console.log('Save & continue clicked');
  }

  /**
   * Enter campaign name. If addTimestamp is true, appends YYYY-MM-DD-HH-mm-ss and returns the full name.
   */
  async enterCampaignName(baseName: string, addTimestamp: boolean = true): Promise<string> {
    const name = baseName.trim();
    const finalName = addTimestamp ? `${name}-${formatTimestamp()}` : name;
    await this.commonPage.waitForCampaignNameInput();
    await this.commonPage.campaignNameInput.first().fill(finalName);
    await this.commonPage.pageRef.waitForTimeout(500);
    console.log('Campaign name entered:', finalName);
    return finalName;
  }

  /** Fill ad group name and ID for the given index. */
  async fillAdGroupNameAndId(index: number, name: string, id: string): Promise<void> {
    await this.commonPage.waitForAdGroupNameInput(index);
    const nameInput = this.commonPage.getAdGroupNameInput(index);
    await nameInput.scrollIntoViewIfNeeded();
    await nameInput.fill(name.trim());
    await this.commonPage.waitForAdGroupIdInput(index);
    await this.commonPage.getAdGroupIdInput(index).fill(id.trim());
    console.log('Ad group name and ID filled for index', index);
  }

  /**
   * Click the first "Select Product" on the page (adgroup0), then wait for options container and select variants.
   */
  async clickSelectProductInRowAndSelectVariants(_index: number, variantsToSelect: number = 3): Promise<void> {
    await this.dismissOpenDropdown();
    await this.commonPage.waitForSelectProductDropdownFirst();
    await this.commonPage.selectProductDropdownFirst.scrollIntoViewIfNeeded();
    await this.commonPage.selectProductDropdownFirst.click();
    await this.commonPage.pageRef.waitForTimeout(5000);
    const optionsContainer = await this.commonPage.waitForDropdownOptionsContainer();
    const checkboxes = optionsContainer.getByRole('checkbox');
    await checkboxes.first().waitFor({ state: 'visible', timeout: 10000 });
    const count = await checkboxes.count();
    const limit = Math.min(variantsToSelect, count);
    for (let i = 0; i < limit; i++) {
      await checkboxes.nth(i).check({ force: true });
    }
    await this.commonPage.pageRef.mouse.click(10, 10);
    console.log('Select Product variants selected, count:', limit);
  }

  /** Select creative variant for the Default ad group (separate step). */
  async selectCreativeVariantForDefault(variantsToSelect: number = 3): Promise<void> {
    await this.dismissOpenDropdown();
    await this.commonPage.waitForDefaultRowSelectProductDropdown();
    await this.commonPage.defaultRowSelectProductDropdown.scrollIntoViewIfNeeded();
    await this.commonPage.defaultRowSelectProductDropdown.click();
    await this.commonPage.pageRef.waitForTimeout(5000);
    const optionsContainer = await this.commonPage.waitForDropdownOptionsContainer();
    const checkboxes = optionsContainer.getByRole('checkbox');
    const count = await checkboxes.count();
    const toSelect = Math.min(count, variantsToSelect);
    for (let i = 0; i < toSelect; i++) {
      await checkboxes.nth(i).check({ force: true });
    }
    await this.commonPage.pageRef.mouse.click(10, 10);
    await this.commonPage.pageRef.waitForTimeout(5000);
    console.log('Default ad group variants selected, count:', toSelect);
  }

  /** Click the clone (copy) icon for the ad group at index. */
  async clickCloneAdGroup(index: number = 0): Promise<void> {
    const rowScoped = this.commonPage.getCloneAdGroupRowScopedIcon(index);
    const fallback = this.commonPage.firstCopyIcon;
    const visibleRowScoped = await rowScoped.waitFor({ state: 'visible', timeout: 5000 }).then(() => true).catch(() => false);
    const icon = visibleRowScoped ? rowScoped : fallback;
    if (!visibleRowScoped) {
      await this.commonPage.waitForFirstCopyIcon();
    }
    await icon.scrollIntoViewIfNeeded();
    await icon.click();
    await this.commonPage.pageRef.waitForTimeout(2000);
    console.log('Clone ad group clicked');
  }

  /**
   * Create adgroup0 only: fill name and ID from test data, then select creative variant.
   */
  async createAdGroups(
    _count: number,
    namePrefix: string,
    variantsToSelect: number = 3
  ): Promise<void> {
    const name = `${namePrefix}1`;
    const id = name;
    await this.fillAdGroupNameAndId(0, name, id);
    await this.clickSelectProductInRowAndSelectVariants(0, variantsToSelect);
    console.log('Ad group created:', name);
  }

  /**
   * Click the clone (copy) icon loopCount times at index, with delayMs between each click.
   */
  async cloneAdGroupLoop(loopCount: number, index: number = 0, delayMs: number = 2000): Promise<void> {
    for (let i = 0; i < loopCount; i++) {
      await this.clickCloneAdGroup(index);
      if (i < loopCount - 1) {
        await this.commonPage.pageRef.waitForTimeout(delayMs);
      }
    }
    console.log('Clone ad group loop done, clones:', loopCount);
  }

  /**
   * Fill ad group name and ID for cloned rows only: indices 1 to clonedRowCount.
   */
  async fillAdGroupNamesAndIdsForClonedRows(clonedRowCount: number, namePrefix: string): Promise<void> {
    for (let i = 1; i <= clonedRowCount; i++) {
      const name = `${namePrefix}${i + 1}`;
      const id = name;
      await this.fillAdGroupNameAndId(i, name, id);
      await this.commonPage.pageRef.waitForTimeout(300);
    }
    console.log('Cloned row names/IDs filled');
  }

  async clickUpdate(): Promise<void> {
    await this.commonPage.waitForUpdateButton();
    await this.commonPage.updateButton.first().click();
    await this.commonPage.pageRef.waitForTimeout(3000);
    console.log('Update clicked');
  }

  async clickGeneratePreview(): Promise<void> {
    await this.commonPage.waitForGeneratePreviewButton();
    await this.commonPage.generatePreviewButton.first().click();
    await this.commonPage.pageRef.waitForTimeout(5000);
    console.log('Generate Preview clicked');
  }

  async waitForPreviewsToLoad(): Promise<void> {
    await this.commonPage.pageRef.waitForLoadState('domcontentloaded');
    await this.commonPage.pageRef.waitForTimeout(15000);
    console.log('Previews load wait done');
  }

  async clickActivateCampaign(): Promise<void> {
    await this.commonPage.waitForActivateCampaignButton();
    await this.commonPage.activateCampaignButton.first().click();
    await this.commonPage.pageRef.waitForLoadState('domcontentloaded').catch(() => {});
    await this.commonPage.pageRef.waitForTimeout(3000);
    console.log('Activate campaign clicked');
  }

  async verifyCampaignInList(campaignName: string): Promise<void> {
    await this.commonPage.pageRef.waitForLoadState('domcontentloaded');
    await this.commonPage.pageRef.waitForTimeout(3000);
    await this.commonPage.waitForCampaignInList(campaignName);
    console.log('Campaign found in list:', campaignName);
  }
}

function formatTimestamp(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const h = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  const sec = String(now.getSeconds()).padStart(2, '0');
  return `${y}-${m}-${d}-${h}-${min}-${sec}`;
}
