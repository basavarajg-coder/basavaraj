import { Page, Locator } from 'playwright';
import { DavinciCmcmAdvertisersPage } from '../../../../pages/davinci-accounts/AllAccountsPage';
import { DavinciCampaignsPage } from '../../../../pages/davinci-accounts/DavinciCampaignsPage';
import { getEnvConfig } from '../../../../src/utils/env-helper';

export class CmcmManageAccountsActions {
  private accountsPage: DavinciCmcmAdvertisersPage;

  constructor(private page: Page) {
    this.accountsPage = new DavinciCmcmAdvertisersPage(page);
  }

  private baseUrl(): string {
    const env = getEnvConfig();
    let u = env.baseUrl.replace('/login.html', '').replace(/\/$/, '');
    if (!u.startsWith('http')) u = `https://${u}`;
    return u;
  }

  /**
   * Ensures the accounts accountsPage is open. Uses direct navigation when not already on `/retailmedia/advertisers`.
   */
  async ensureOnAdvertisersAccountsPage(): Promise<void> {
    const u = this.page.url();
    if (u.includes('/retailmedia/advertisers')) {
      await this.accountsPage.pageHeader().waitFor({ state: 'visible', timeout: 30000 });
      return;
    }
    await this.page.goto(`${this.baseUrl()}/retailmedia/advertisers`, {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
    await this.accountsPage.pageHeader().waitFor({ state: 'visible', timeout: 30000 });
  }

  async verifyAccountsPageLoaded(): Promise<void> {
    await this.accountsPage.pageHeader().waitFor({ state: 'visible', timeout: 30000 });
    const text = (await this.accountsPage.pageHeader().textContent())?.trim() ?? '';
    if (!/Commerce Media Campaign Manager/i.test(text)) {
      throw new Error(`Unexpected accounts accountsPage header text: "${text}"`);
    }
  }

  async searchAccounts(searchTerm: string): Promise<void> {
    // Auth restore + @davinci-account can land on /retailmedia/{id}/campaign; Background may skip "open product" when skipLogin.
    await this.ensureOnAdvertisersAccountsPage();

    const input = this.accountsPage.searchInput();
    await input.waitFor({ state: 'visible', timeout: 20000 });
    await input.fill(searchTerm);
    await this.accountsPage.searchSubmitButton().click();
  }

  async assertAdvertiserCardVisible(accountKey: string, displayName?: string): Promise<void> {
    const card = await this.resolveAdvertiserCard(accountKey, displayName);
    await card.waitFor({ state: 'visible', timeout: 20000 });
  }

  private async resolveAdvertiserCard(accountKey: string, displayName?: string): Promise<Locator> {
    const byTestId = this.accountsPage.advertiserNameCard(accountKey);
    if (await byTestId.isVisible({ timeout: 3000 }).catch(() => false)) {
      return byTestId;
    }

    const name = displayName ?? accountKey;
    const byName = this.accountsPage.advertiserCardByDisplayName(name);
    if (await byName.isVisible({ timeout: 5000 }).catch(() => false)) {
      return byName;
    }

    return byTestId;
  }

  /**
   * Searches the hub, then opens the advertiser card (scrolls virtualized list into view).
   */
  async openAdvertiserCard(accountKey: string, displayName?: string): Promise<void> {
    const searchTerm = displayName ?? accountKey;
    await this.searchAccounts(searchTerm);
    await this.page.waitForTimeout(1500);

    const card = await this.resolveAdvertiserCard(accountKey, displayName);
    await card.scrollIntoViewIfNeeded();
    await card.waitFor({ state: 'visible', timeout: 20000 });
    await card.click({ timeout: 30000 });
    await this.page.waitForURL(/\/retailmedia\/\d+\//, { timeout: 45000 });
  }

  /**
   * Asserts `/retailmedia/{id}/campaign` and waits for campaigns shell without the generic
   */
  async verifyRetailMediaCampaignsPageOpened(): Promise<void> {
    const p = new DavinciCampaignsPage(this.page);
    await p.verifyUrlPattern();
    const shellReady = this.page
      .getByTestId('create-campaign')
      .or(this.page.getByTestId('breadcrumb-item-Campaign'))
      .or(this.page.getByTestId('search-campaigns'));
    await shellReady.first().waitFor({ state: 'visible', timeout: 20000 });
  }

  getActivePage(): Page {
    return this.page;
  }

  setPage(p: Page): void {
    this.page = p;
    this.accountsPage = new DavinciCmcmAdvertisersPage(p);
  }
}
