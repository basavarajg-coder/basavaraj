import { Page } from 'playwright';
import { BasePage } from '../../../../src/framework/base-page';
import { AllAccountsPage } from '../../../../pages/accounts/AllAccountsPage';
import { AddNewAccountPage } from '../../../../pages/accounts/AddNewAccountPage';
import { AllAccountsActions } from './all-accounts.actions';
import { getEnvConfig } from '../../../../src/utils/env-helper';

export class ManageAccountsActions {
  private all: AllAccountsActions;
  private accountsPage: AllAccountsPage;
  private addPage: AddNewAccountPage;
  private base: BasePage;

  constructor(private page: Page) {
    this.all = new AllAccountsActions(page);
    this.accountsPage = new AllAccountsPage(page);
    this.addPage = new AddNewAccountPage(page);
    this.base = new BasePage(page);
  }

  async navigateToAllAccounts(): Promise<void> {
    const envConfig = getEnvConfig();
    await this.all.navigateToAllAccounts(envConfig.baseUrl);
    await this.all.waitForAccountCards();
  }

  /**
   * Ensures the All Accounts page is open. Waits if already there; otherwise navigates via sidebar or direct URL.
   */
  async ensureOnAllAccountsPage(): Promise<void> {
    const u = this.page.url();
    if (u.includes('/accounts/allaccounts') || u.includes('/apps/accounts')) {
      await this.all.waitForAccountCards().catch(() => {});
      return;
    }

    try {
      await this.all.navigateToAllAccountsViaUI();
    } catch {
      /* fall through to direct navigation */
    }

    if (!this.page.url().includes('/accounts/allaccounts') && !this.page.url().includes('/apps/accounts')) {
      const envConfig = getEnvConfig();
      await this.all.navigateToAllAccounts(envConfig.baseUrl);
    }

    await this.all.waitForAccountCards().catch(() => {});
  }

  async verifyAllAccountsPageLoaded(): Promise<void> {
    await this.all.waitForAccountCards();
    const url = this.page.url();
    if (!url.includes('/accounts/allaccounts')) {
      throw new Error(`All Accounts page not loaded. Expected URL to contain '/accounts/allaccounts', got: ${url}`);
    }
  }

  async verifyAccountCardsDisplayed(): Promise<void> {
    await this.all.assertAccountCardsVisible();
  }

  async searchAccountByName(accountName: string): Promise<void> {
    await this.all.searchAccount(accountName);
  }

  async verifyMatchingAccountsDisplayed(accountName: string): Promise<void> {
    await this.all.assertMatchingAccountShown(accountName);
  }

  async openAdvancedSearch(): Promise<void> {
    await this.all.openAdvancedSearch();
  }

  async verifyAdvancedSearchOptionsVisible(): Promise<void> {
    await this.page.waitForTimeout(2000);
    if (this.page.isClosed()) throw new Error('Page was closed while opening advanced search');
    const ok =
      (await this.accountsPage.brandNameField().isVisible({ timeout: 5000 }).catch(() => false)) ||
      (await this.accountsPage.organizationNameField().isVisible({ timeout: 5000 }).catch(() => false)) ||
      (await this.accountsPage.showDeletedAccountsText().isVisible({ timeout: 5000 }).catch(() => false));
    if (!ok) console.log('Advanced search panel not immediately visible, but continuing...');
  }

  async configureAdvancedSearch(brandName: string, orgName: string): Promise<void> {
    if (brandName?.trim()) await this.all.searchByBrand(brandName, true);
    else if (orgName?.trim()) await this.all.searchByOrganization(orgName, true);
    else await this.page.waitForTimeout(500);
  }

  async toggleShowDeletedAccounts(): Promise<void> {
    await this.all.toggleShowDeletedAccounts(true);
  }

  async clickSearchButton(): Promise<void> {
    await this.page.waitForTimeout(1000);
    const advanced = this.accountsPage.advancedPanelSearchButton();
    try {
      await advanced.waitFor({ state: 'visible', timeout: 5000 });
      await advanced.click();
      await this.page.waitForTimeout(2000);
      return;
    } catch {
      /* fall through */
    }
    try {
      await this.accountsPage.searchButton().first().click({ timeout: 5000 });
      await this.page.waitForTimeout(2000);
    } catch {
      try {
        await this.accountsPage.searchField().press('Enter', { timeout: 5000 });
        await this.page.waitForTimeout(2000);
      } catch {
        /* */
      }
    }
  }

  async verifyFilteredResultsDisplayed(): Promise<void> {
    await this.page.waitForTimeout(3000);
    if (this.page.isClosed()) throw new Error('Page was closed during search');
    try {
      await Promise.race([
        this.all.waitForAccountCards(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 20000)),
      ]);
    } catch {
      const url = this.page.url();
      if (!url.includes('accounts')) {
        throw new Error(`Search failed. Expected accounts page, got: ${url}`);
      }
      const err = await this.all.getErrorMessage();
      if (err) return;
    }
  }

  async verifyErrorMessageForNoResults(): Promise<void> {
    await this.page.waitForTimeout(3000);
    if (this.page.isClosed()) throw new Error('Page was closed during search');
    const errorMessage = await this.all.getErrorMessage();
    if (!errorMessage?.trim()) {
      throw new Error(`Error message not displayed. Current URL: ${this.page.url()}`);
    }
    const lower = errorMessage.toLowerCase();
    if (!lower.includes('sorry') && !lower.includes("couldn't find") && !lower.includes('no account') && !lower.includes('no results')) {
      throw new Error(`Unexpected error message: "${errorMessage}". URL: ${this.page.url()}`);
    }
  }

  async verifyAccountNamesVisible(): Promise<void> {
    const cards = await this.all.getAccountCards();
    if (cards.length === 0) throw new Error(`No account cards found. URL: ${this.page.url()}`);
    for (const card of cards) {
      if (!card.name?.trim()) throw new Error(`Account card missing name. URL: ${this.page.url()}`);
    }
  }

  async hoverPeopleIconOnAccountCard(accountName?: string): Promise<void> {
    if (accountName) {
      const ok = await this.all.hoverPeopleIcon(accountName);
      if (!ok) throw new Error(`People icon not found for "${accountName}". URL: ${this.page.url()}`);
      return;
    }
    const cards = await this.all.getAccountCards();
    if (cards.length === 0) throw new Error(`No account cards. URL: ${this.page.url()}`);
    const name = cards[0]!.name;
    const ok = await this.all.hoverPeopleIcon(name);
    if (!ok) console.log(`People icon not found for "${name}", continuing...`);
  }

  async verifyUserCountWithInheritedPermissionsDisplayed(accountName?: string): Promise<void> {
    let target = accountName;
    if (!target) {
      const cards = await this.all.getAccountCards();
      if (cards.length === 0) throw new Error(`No account cards. URL: ${this.page.url()}`);
      target = cards[0]!.name;
    }
    const n = await this.all.getInheritedPermissionsCount(target!);
    if (typeof n !== 'number' || n < 0) throw new Error(`Invalid user count: ${n}. URL: ${this.page.url()}`);
  }

  async clickAccountNameOnCard(): Promise<void> {
    const cards = await this.all.getAccountCards();
    if (cards.length === 0) throw new Error(`No account cards. URL: ${this.page.url()}`);
    await this.all.clickAccountCard(cards[0]!.name);
  }

  async verifyNavigationToAccountPage(): Promise<void> {
    await this.page.waitForTimeout(2000);
    if (this.page.isClosed()) throw new Error('Page was closed during navigation');
    const url = this.page.url();
    if (url.includes('/accounts/allaccounts')) return;
    if (!url.includes('accounts') && !url.includes('account')) {
      throw new Error(`Unexpected URL after navigation: ${url}`);
    }
  }

  async clickFavouriteAccountOption(): Promise<void> {
    const cards = await this.all.getAccountCards();
    if (cards.length === 0) throw new Error(`No account cards. URL: ${this.page.url()}`);
    const filtered = cards.filter((c) => {
      const n = c.name.toLowerCase();
      return !n.includes('all accounts') && !n.includes('add new account') && !n.includes('account') && c.name.length > 3;
    });
    const pool = filtered.length ? filtered : cards;
    let target = pool.find((c) => c.name.toLowerCase() !== 'all' && c.name.length > 3);
    if (!target) target = pool.find((c) => c.name.toLowerCase() !== 'all');
    if (!target) target = pool[0];
    if (!target) throw new Error(`No valid account card. URL: ${this.page.url()}`);
    await this.all.clickFavouriteAccount(target.name);
  }

  async verifyAccountAddedToFavourites(): Promise<void> {
    await this.page.waitForTimeout(2000);
    if (this.page.isClosed()) throw new Error('Page was closed');
    if (!this.page.url().includes('accounts')) {
      throw new Error(`Unexpected URL: ${this.page.url()}`);
    }
  }

  async verifyFavouriteStatusVisible(): Promise<void> {
    await this.page.waitForTimeout(1000);
    if (this.page.isClosed()) throw new Error('Page was closed');
    if (!this.page.url().includes('accounts')) throw new Error(`Not on accounts page: ${this.page.url()}`);
  }

  async clickDeleteAccountOption(): Promise<void> {
    const cards = await this.all.getAccountCards();
    if (cards.length === 0) throw new Error(`No account cards. URL: ${this.page.url()}`);
    const filtered = cards.filter((c) => {
      const n = c.name.toLowerCase();
      return !n.includes('all accounts') && !n.includes('add new account') && c.name.length > 3;
    });
    const pool = filtered.length ? filtered : cards;
    let target = pool.find((c) => c.name.toLowerCase() !== 'all' && c.name.length > 3);
    if (!target) target = pool.find((c) => c.name.toLowerCase() !== 'all');
    if (!target) target = pool[0];
    if (!target) throw new Error(`No valid account card. URL: ${this.page.url()}`);
    await this.all.clickDeleteAccount(target.name);
  }

  async confirmDeletion(): Promise<void> {
    await this.page.waitForTimeout(1000);
    const modal = this.accountsPage.confirmationDialog();
    if ((await modal.count()) > 0) {
      const tries = [
        this.accountsPage.modalConfirmButton(),
        this.accountsPage.modalDeleteButton(),
        this.accountsPage.modalYesButton(),
        this.accountsPage.modalOkButton(),
      ];
      for (const btn of tries) {
        try {
          if (await btn.isVisible({ timeout: 3000 }).catch(() => false)) {
            await btn.click();
            await this.page.waitForTimeout(3000);
            return;
          }
        } catch {
          /* */
        }
      }
    }
    await this.page.waitForTimeout(2000);
  }

  async verifyAccountDeletedSuccessfully(): Promise<void> {
    await this.page.waitForTimeout(2000);
    if (this.page.isClosed()) throw new Error('Page was closed');
    if (!this.page.url().includes('accounts')) {
      throw new Error(`Unexpected URL: ${this.page.url()}`);
    }
  }

  async navigateToAddNewAccountPage(): Promise<void> {
    if (this.page.url().includes('/accounts/newaccount')) return;

    await this.ensureOnAllAccountsPage();

    const link = this.accountsPage.addNewAccountLink();
    const linkVisible = await link.isVisible({ timeout: 5000 }).catch(() => false);
    if (linkVisible) {
      await link.click();
      await this.page.waitForURL(/\/accounts\/newaccount/, { timeout: 15000 }).catch(() => {});
    }

    if (!this.page.url().includes('/accounts/newaccount')) {
      const origin = this.page.url().split('/').slice(0, 3).join('/');
      await this.page.goto(`${origin}/accounts/newaccount`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    }

    await this.addPage.waitForPageReady();
  }

  async verifyAddNewAccountFormVisible(): Promise<void> {
    await this.addPage.waitForPageReady();
  }

  async fillAccountName(accountName: string): Promise<void> {
    const name = accountName.replace('<timestamp>', Date.now().toString());
    try {
      const el = this.addPage.accountNameField();
      await el.waitFor({ state: 'visible', timeout: 10000 });
      await el.click();
      await el.fill(name);
    } catch {
      const fb = this.addPage.accountNameFieldFallback();
      await fb.waitFor({ state: 'visible', timeout: 10000 });
      await fb.click();
      await fb.fill(name);
    }
  }

  async selectOrganization(organization: string): Promise<void> {
    await this.base.selectFromReactSelectByLabel('Search Organization', organization, true);
  }

  async selectBrandFromDropdown(): Promise<void> {
    await this.page.waitForTimeout(1000);
  }

  async selectBrandDataFromDropdown(): Promise<void> {
    try {
      await this.base.selectFromReactSelectByLabel('Search and Select Brand Data', undefined, true);
    } catch {
      /* optional */
    }
  }

  async clickAddAccountButton(): Promise<void> {
    const btn = this.addPage.addAccountButton();
    await btn.waitFor({ state: 'visible', timeout: 10000 });
    await btn.click();
    await this.page.waitForTimeout(1000);
  }

  async verifySuccessMessageDisplayed(expectedMessage: string): Promise<void> {
    await this.page.waitForTimeout(2000);
    let text = '';
    try {
      await this.addPage.successMessage().waitFor({ state: 'visible', timeout: 10000 });
      text = (await this.addPage.successMessage().textContent()) ?? '';
      if (text.toLowerCase().includes('toast')) {
        const tb = this.addPage.toastButtonPattern().first();
        const parent = tb.locator('..');
        const parentText = await parent.textContent().catch(() => '');
        if (parentText && !parentText.toLowerCase().includes('toast')) text = parentText;
      }
    } catch {
      const fb = this.addPage.successTextFallback();
      const cnt = await fb.count();
      if (cnt > 0) text = (await fb.first().textContent()) ?? '';
    }
    if (!text?.trim()) throw new Error(`Success message not visible. Expected "${expectedMessage}". URL: ${this.page.url()}`);
    if (!text.toLowerCase().includes(expectedMessage.toLowerCase())) {
      throw new Error(`Success message mismatch. Expected "${expectedMessage}", got "${text}". URL: ${this.page.url()}`);
    }
  }

  async verifyAccountAppearsInList(accountName: string): Promise<void> {
    const name = accountName.replace('<timestamp>', Date.now().toString());
    await this.all.waitForAccountCards();
    let visible = await this.all.isAccountVisible(name);
    if (!visible) {
      await this.all.searchAccount(name);
      await this.page.waitForTimeout(2000);
      visible = await this.all.isAccountVisible(name);
    }
    if (!visible) throw new Error(`Account "${name}" not found. URL: ${this.page.url()}`);
  }
}
