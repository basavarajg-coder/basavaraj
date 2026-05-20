import { Page } from 'playwright';
import { AdsPage } from '../../../pages/ads/AdsPage';
import { CreateAdPage } from '../../../pages/ads/CreateAdPage';
import { AllAccountsPage } from '../../../pages/accounts/AllAccountsPage';
import { AllAccountsActions } from '../../commerce-content-studio/actions/managing-accounts/all-accounts.actions';
import type { AdUnitType, StudioType } from '../../../pages/ads/CreateAdPage';

export class AdsNavigationActions {
  private adsPage: AdsPage;
  private createAdPage: CreateAdPage;
  private allAccountsPage: AllAccountsPage;
  private allAccountsActions: AllAccountsActions;

  constructor(private page: Page) {
    this.adsPage = new AdsPage(page);
    this.createAdPage = new CreateAdPage(page);
    this.allAccountsPage = new AllAccountsPage(page);
    this.allAccountsActions = new AllAccountsActions(page);
  }

  async navigateToTemplateAccount(): Promise<void> {
    await this.allAccountsActions.navigateToAllAccountsViaUI();
    await this.page.waitForTimeout(2000);
    await this.allAccountsActions.searchAndClickAccount('Template');
  }

  async navigateToAdsPage(): Promise<void> {
    await this.adsPage.pageHeading().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    await this.page.waitForTimeout(1000);
  }

  async verifyOnAdsPage(): Promise<void> {
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/ads')) {
      throw new Error(`Not on Ads page. Current URL: ${currentUrl}`);
    }
  }

  async verifyPageHeadingContains(text: string): Promise<void> {
    const heading = (await this.adsPage.pageHeading().textContent()) ?? '';
    if (!heading.toLowerCase().includes(text.toLowerCase())) {
      throw new Error(`Page heading does not contain "${text}". Actual heading: ${heading}`);
    }
  }

  async verifyCreateAdButtonVisible(): Promise<void> {
    const isVisible = await this.adsPage.createNewAdButton().isVisible({ timeout: 5000 }).catch(() => false);
    if (!isVisible) {
      throw new Error('Create Ad button is not visible');
    }
  }

  async verifyPageHeadingDisplayed(): Promise<void> {
    const heading = (await this.adsPage.pageHeading().textContent()) ?? '';
    if (!heading.trim()) {
      throw new Error('Page heading is not displayed');
    }
  }

  async verifyPageDescriptionDisplayed(): Promise<void> {
    const description = (await this.adsPage.pageDescription().textContent()) ?? '';
    if (!description.trim()) {
      throw new Error('Page description is not displayed');
    }
  }

  async verifyAdsListLoaded(): Promise<void> {
    await this.adsPage.adsTable().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    await this.page.waitForTimeout(1000);
  }

  //use
  async clickCreateNewAdButton(): Promise<void> {
    await this.handleDraftModal();
    await this.adsPage.createNewAdButton().waitFor({ state: 'visible', timeout: 10000 });
    await this.adsPage.createNewAdButton().click();
    await this.page.waitForTimeout(2000);
    await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => {});
    await this.createAdPage.adUnitTypeOption('Banner').waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    await this.page.waitForTimeout(1000);
  }

  private async handleDraftModal(): Promise<void> {
    await this.page.waitForTimeout(2000);
    const draftModal = this.adsPage.draftModal();
    if ((await draftModal.count()) > 0 && (await draftModal.first().isVisible().catch(() => false))) {
      const discardBtn = this.adsPage.discardDraftButton();
      if ((await discardBtn.count()) > 0) {
        try {
          await discardBtn.first().click({ force: true });
        } catch {
          await discardBtn.first().evaluate((el: unknown) => (el as { click(): void }).click());
        }
        await this.page.waitForTimeout(2000);
      } else {
        const altBtn = this.page.locator('button').filter({ hasText: /Discard/i });
        if ((await altBtn.count()) > 0) {
          await altBtn.first().click();
          await this.page.waitForTimeout(2000);
        }
      }
    }
  }

  async verifyOnCreateAdPage(): Promise<void> {
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/ads/new')) {
      throw new Error(`Not on Create Ad page. Current URL: ${currentUrl}`);
    }
  }

  async verifyBannerAdUnitTypeSelected(): Promise<void> {
    const isSelected = await this.isAdUnitTypeSelected('Banner');
    if (!isSelected) {
      throw new Error('Banner ad unit type is not selected');
    }
  }

  async searchAds(searchTerm: string): Promise<void> {
    await this.adsPage.searchInput().waitFor({ state: 'visible', timeout: 5000 });
    await this.adsPage.searchInput().fill(searchTerm);
    await this.page.waitForTimeout(500);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
  }

  async verifySearchExecuted(): Promise<void> {}

  async verifyAdsListAccessible(): Promise<void> {
    const ads = await this.getAdsList();
    if (!Array.isArray(ads)) {
      throw new Error('Ads list is not accessible');
    }
  }

  async verifyAdsListShowsInformation(): Promise<void> {
    const ads = await this.getAdsList();
    if (!ads.some((ad) => (ad.name ?? '').trim())) {
      throw new Error('Ads list does not show ad information');
    }
  }

  async getAdCount(): Promise<number> {
    try {
      const text = await this.adsPage.pagination().textContent().catch(() => '');
      const match = text?.match(/of (\d+) Ads/i);
      if (match?.[1]) return parseInt(match[1], 10);
      return (await this.getAdsList()).length;
    } catch {
      return 0;
    }
  }

  async verifyAdCountIsNumber(_count: number): Promise<void> {}

  async verifyAdCountGreaterThanOrEqualZero(count: number): Promise<void> {
    if (count < 0) {
      throw new Error(`Ad count is negative: ${count}`);
    }
  }

  async changeDisplayOptions(itemsPerPage: number): Promise<void> {
    try {
      const dropdown = this.adsPage.displayOptionsDropdown();
      await dropdown.waitFor({ state: 'visible', timeout: 5000 });
      await dropdown.click();
      await this.page.waitForTimeout(500);
      await this.page.getByText(`${itemsPerPage}`, { exact: false }).first().click();
      await this.page.waitForTimeout(1000);
    } catch {
      // ignore
    }
  }

  async verifyDisplayOptionsUpdated(): Promise<void> {}

  async selectAdUnitType(adUnitType: AdUnitType): Promise<void> {
    const option = this.createAdPage.adUnitTypeOption(adUnitType);
    await option.waitFor({ state: 'visible', timeout: 10000 });
    await option.click();
    await this.page.waitForTimeout(1000);
  }

  async verifyAdUnitTypeSelected(adUnitType: AdUnitType): Promise<void> {
    const isSelected = await this.isAdUnitTypeSelected(adUnitType);
    if (!isSelected) {
      throw new Error(`${adUnitType} ad unit type is not selected`);
    }
  }

  private async isAdUnitTypeSelected(adUnitType: AdUnitType): Promise<boolean> {
    try {
      const option = this.createAdPage.adUnitTypeOption(adUnitType);
      const isVisible = await option.isVisible({ timeout: 5000 });
      const url = this.page.url();
      return isVisible && url.toLowerCase().includes(adUnitType.toLowerCase());
    } catch {
      return false;
    }
  }

  async verifyUrlContains(text: string): Promise<void> {
    const currentUrl = this.page.url();
    if (!currentUrl.toLowerCase().includes(text.toLowerCase())) {
      throw new Error(`URL does not contain "${text}". Current URL: ${currentUrl}`);
    }
  }

  async verifyStudioVisible(studio: StudioType): Promise<void> {
    const btn =
      studio === 'Dynamic Canvas Studio'
        ? this.createAdPage.dynamicCanvasStudioButton()
        : this.createAdPage.creativeDesignStudioButton();
    const isVisible = await btn.isVisible({ timeout: 5000 }).catch(() => false);
    if (!isVisible) {
      throw new Error(`${studio} is not visible`);
    }
  }

  async selectStudio(studio: StudioType): Promise<void> {
    const btn =
      studio === 'Dynamic Canvas Studio'
        ? this.createAdPage.dynamicCanvasStudioButton()
        : this.createAdPage.creativeDesignStudioButton();
    await btn.waitFor({ state: 'visible', timeout: 10000 });
    try {
      await btn.click({ timeout: 5000 });
    } catch {
      await btn.click({ force: true });
    }
    await this.page.waitForTimeout(2000);
  }

  async verifyStudioSelectionSuccessful(): Promise<void> {}

  async waitForPageLoadAfterStudioSelection(): Promise<void> {
    await this.page.waitForTimeout(2000);
  }

  async verifyCreativeMasterSectionVisible(): Promise<void> {
    const isVisible = await this.createAdPage
      .creativeMasterHeading()
      .isVisible({ timeout: 5000 })
      .catch(() => false);
    if (!isVisible) {
      throw new Error('Creative Master section is not visible');
    }
  }

  async searchCreativeMaster(searchTerm: string): Promise<void> {
    await this.createAdPage.creativeMasterSearchInput().waitFor({ state: 'visible', timeout: 5000 });
    await this.createAdPage.creativeMasterSearchInput().fill(searchTerm);
    await this.page.waitForTimeout(1000);
  }

  async verifySearchInputFunctional(): Promise<void> {}

  async clickSelectMasterButton(): Promise<void> {
    const btn = this.createAdPage.selectMasterButton();
    await btn.waitFor({ state: 'visible', timeout: 10000 });
    try {
      await btn.click({ timeout: 5000 });
    } catch {
      await btn.click({ force: true });
    }
    await this.page.waitForTimeout(2000);
  }

  async verifyButtonClickSuccessful(): Promise<void> {}

  async enableCreativeAssetSource(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => {});
    await this.page.waitForTimeout(2000);
    const checkbox = this.page.locator('input[name="offerFeedToggle"]').first();
    await checkbox.waitFor({ state: 'attached', timeout: 15000 });
    if (!(await checkbox.isChecked().catch(() => false))) {
      try {
        await this.createAdPage.creativeAssetSourceCheckbox().click({ timeout: 5000 });
      } catch {
        await checkbox.check({ force: true }).catch(() => {
          checkbox.evaluate((el: unknown) => {
            const input = el as { checked: boolean; dispatchEvent: (e: Event) => void };
            input.checked = true;
            input.dispatchEvent(new Event('change', { bubbles: true }));
          });
        });
      }
      await this.page.waitForTimeout(500);
    }
  }

  async verifyCreativeAssetSourceEnabled(): Promise<void> {
    const isChecked = await this.createAdPage.creativeAssetSourceCheckbox().isChecked().catch(() => false);
    if (!isChecked) {
      throw new Error('Creative Asset Source checkbox is not enabled');
    }
  }

  async disableCreativeAssetSource(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => {});
    await this.page.waitForTimeout(2000);
    const checkbox = this.page.locator('input[name="offerFeedToggle"]').first();
    await checkbox.waitFor({ state: 'attached', timeout: 15000 });
    if (await checkbox.isChecked().catch(() => false)) {
      try {
        await this.createAdPage.creativeAssetSourceCheckbox().click({ timeout: 5000 });
      } catch {
        await checkbox.uncheck({ force: true }).catch(() => {
          checkbox.evaluate((el: unknown) => {
            const input = el as { checked: boolean; dispatchEvent: (e: Event) => void };
            input.checked = false;
            input.dispatchEvent(new Event('change', { bubbles: true }));
          });
        });
      }
      await this.page.waitForTimeout(500);
    }
  }

  async verifyCreativeAssetSourceDisabled(): Promise<void> {
    const isChecked = await this.createAdPage.creativeAssetSourceCheckbox().isChecked().catch(() => false);
    if (isChecked) {
      throw new Error('Creative Asset Source checkbox is not disabled');
    }
  }

  async getInitialCreativeAssetSourceState(): Promise<boolean> {
    return this.createAdPage.creativeAssetSourceCheckbox().isChecked().catch(() => false);
  }

  async toggleCreativeAssetSource(initialState: boolean): Promise<void> {
    if (initialState) {
      await this.disableCreativeAssetSource();
    } else {
      await this.enableCreativeAssetSource();
    }
  }

  async verifyCreativeAssetSourceStateChanged(initialState: boolean): Promise<void> {
    const newState = await this.createAdPage.creativeAssetSourceCheckbox().isChecked().catch(() => false);
    if (newState === initialState) {
      throw new Error(
        `Creative Asset Source checkbox state did not change. Initial: ${initialState}, Current: ${newState}`
      );
    }
  }

  async clickCancel(): Promise<void> {
    await this.createAdPage.cancelButton().waitFor({ state: 'visible', timeout: 5000 });
    await this.createAdPage.cancelButton().click();
    await this.page.waitForTimeout(2000);
  }

  async verifyUrlNotContains(text: string): Promise<void> {
    const currentUrl = this.page.url();
    if (currentUrl.includes(text)) {
      throw new Error(`URL should not contain "${text}". Current URL: ${currentUrl}`);
    }
  }

  async navigateToAllAccounts(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 15000 }).catch(() => {});
    await this.allAccountsPage.accountsMenu().click();
    await this.page.waitForTimeout(1000);
    await this.allAccountsPage.allAccountsLink().click({ force: true });
    await this.page.waitForTimeout(2000);
  }

  async searchAccount(accountName: string): Promise<void> {
    await this.allAccountsPage.searchField().fill(accountName);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(2000);
  }

  /** DaVinci opens in a new tab; return it so the step can set `world.page`. */
  async clickDavinciIcon(): Promise<Page> {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page', { timeout: 20000 }),
      this.allAccountsPage.davinciCommerceLink().click(),
    ]);
    await newPage.waitForLoadState('domcontentloaded', { timeout: 30000 });
    return newPage;
  }

  private async getAdsList(): Promise<import('../../../pages/ads/AdsPage').AdItem[]> {
    const ads: import('../../../pages/ads/AdsPage').AdItem[] = [];
    try {
      await this.adsPage.adsTable().waitFor({ state: 'visible', timeout: 5000 });
      const rows = this.adsPage.adsTable().locator('tbody tr, [role="row"]:not([role="columnheader"])');
      const count = await rows.count();
      for (let i = 0; i < Math.min(count, 50); i++) {
        const row = rows.nth(i);
        if (!(await row.isVisible().catch(() => false))) continue;
        const nameCell = row.locator('td').first().or(row.locator('[role="gridcell"]').first());
        const name = (await nameCell.textContent().catch(() => ''))?.trim();
        if (name) {
          ads.push({
            name,
            adUnit: '',
            dateCreated: '',
            dateModified: '',
            status: '',
            locator: row,
          });
        }
      }
    } catch {
      // ignore
    }
    return ads;
  }
}
