import { Page } from 'playwright';
import { BasePage } from '../../../../src/framework/base-page';
import { AddNewAccountPage } from '../../../../pages/accounts/AddNewAccountPage';
import { ManageAccountsActions } from '../../../commerce-content-studio/actions/managing-accounts/manage-accounts.actions';
import { CmcmManageAccountsActions } from '../Common/manage-accounts.actions';
import { getEnvConfig } from '../../../../src/utils/env-helper';

export class CreatingDavinciAccountActions {
  private addPage: AddNewAccountPage;
  private manageAccounts: ManageAccountsActions;
  private cmcmAccounts: CmcmManageAccountsActions;
  private base: BasePage;

  constructor(private page: Page) {
    this.addPage = new AddNewAccountPage(page);
    this.manageAccounts = new ManageAccountsActions(page);
    this.cmcmAccounts = new CmcmManageAccountsActions(page);
    this.base = new BasePage(page);
  }

  setPage(page: Page): void {
    this.page = page;
    this.addPage = new AddNewAccountPage(page);
    this.manageAccounts = new ManageAccountsActions(page);
    this.cmcmAccounts = new CmcmManageAccountsActions(page);
    this.base = new BasePage(page);
  }

  async selectAccountType(accountType: string): Promise<void> {
    const aliases: Record<string, string[]> = {
      'Campaign Manager': ['Campaign Manager', 'DaVinci Commerce'],
      'DaVinci Commerce': ['DaVinci Commerce', 'Campaign Manager'],
      'Content Studio': ['Content Studio', 'Jivox IQ'],
      'Jivox IQ': ['Jivox IQ', 'Content Studio'],
    };
    const labels = aliases[accountType] ?? [accountType];
    for (const label of labels) {
      const option = this.addPage.accountTypeRadio(label);
      if (await option.isVisible({ timeout: 5000 }).catch(() => false)) {
        await option.click({ force: true });
        if (/campaign manager|davinci commerce/i.test(accountType)) {
          await this.addPage.waitForCampaignManagerFields();
        } else {
          await this.page.waitForTimeout(800);
        }
        return;
      }
    }
    throw new Error(`Account type "${accountType}" not found on Add New Account form. URL: ${this.page.url()}`);
  }

  async fillAdvertiserAccountName(rawName: string): Promise<string> {
    const name = rawName.replace('<timestamp>', Date.now().toString());
    await this.addPage.waitForCampaignManagerFields().catch(() => {});

    const attempts: Array<() => Promise<void>> = [
      async () => {
        const el = this.page.getByTestId('accountName');
        await el.waitFor({ state: 'visible', timeout: 8000 });
        await el.click();
        await el.fill(name);
      },
      async () => {
        const form = this.page.locator('form[role="form"].account-form').nth(1);
        const input = form.getByRole('textbox').filter({ hasNot: this.page.locator('[disabled]') }).first();
        await input.waitFor({ state: 'visible', timeout: 8000 });
        await input.click();
        await input.fill(name);
      },
      async () => {
        const field = this.addPage.advertiserAccountNameField();
        await field.waitFor({ state: 'visible', timeout: 8000 });
        await field.click();
        await field.fill(name);
      },
      async () => {
        const fb = this.addPage.accountNameFieldFallback();
        await fb.waitFor({ state: 'visible', timeout: 8000 });
        await fb.click();
        await fb.fill(name);
      },
    ];

    for (const attempt of attempts) {
      try {
        await attempt();
        return name;
      } catch {
        /* try next strategy */
      }
    }

    throw new Error(
      `Could not fill advertiser account name on Add New Account form. URL: ${this.page.url()}`
    );
  }

  async selectRetailer(retailer: string): Promise<void> {
    const envConfig = getEnvConfig();
    const configOrg =
      (envConfig as { organization?: string; testPerson?: { organization?: string } }).organization ??
      (envConfig as { testPerson?: { organization?: string } }).testPerson?.organization;
    const finalRetailer =
      !retailer || retailer === '<from-config>' || retailer === 'TODO'
        ? configOrg ?? retailer
        : retailer;
    if (!finalRetailer?.trim()) {
      throw new Error('Retailer not provided and not found in environment config');
    }
    try {
      await this.base.selectFromReactSelectByLabel('Select Retailer', finalRetailer, true);
    } catch {
      await this.base.selectFromReactSelectByLabel('Search Retailer', finalRetailer, true);
    }
  }

  async clickAddDaVinciCommerceAccount(): Promise<void> {
    const btn = this.addPage.addDaVinciCommerceAccountButton();
    await btn.waitFor({ state: 'visible', timeout: 15000 });
    await btn.click();
    await this.page.waitForTimeout(2000);
  }

  async clickCancelOnAddNewAccount(): Promise<void> {
    await this.addPage.cancelButton().click();
    await this.page.waitForTimeout(1000);
  }

  async verifyDaVinciAccountCreationSuccess(): Promise<void> {
    const patterns = [/account.*created/i, /successfully/i, /success/i];
    const toast = this.addPage.successMessage();
    const visible = await toast.isVisible({ timeout: 15000 }).catch(() => false);
    if (visible) {
      const text = (await toast.textContent()) ?? '';
      if (patterns.some((p) => p.test(text))) return;
    }
    const body = (await this.page.locator('body').textContent()) ?? '';
    if (patterns.some((p) => p.test(body))) return;
    if (this.page.url().includes('/accounts/allaccounts')) return;
    throw new Error(`DaVinci account creation success not confirmed. URL: ${this.page.url()}`);
  }

  async verifyRequiredFieldValidation(): Promise<void> {
    await this.page.waitForTimeout(1000);
    if (!this.page.url().includes('/accounts/newaccount')) {
      throw new Error(`Expected to remain on new account form after validation failure. URL: ${this.page.url()}`);
    }
    const banner = this.addPage.validationErrorBanner();
    const bannerVisible = await banner.isVisible({ timeout: 5000 }).catch(() => false);
    const invalidFields = await this.page.locator('input:invalid, [aria-invalid="true"]').count();
    if (!bannerVisible && invalidFields === 0) {
      const body = ((await this.page.locator('body').textContent()) ?? '').toLowerCase();
      if (body.includes('required') || body.includes('please enter') || body.includes('please select')) return;
      throw new Error(`No validation feedback visible on Add New Account form. URL: ${this.page.url()}`);
    }
  }

  async verifyAccountNotInCmcmList(accountKey: string): Promise<void> {
    await this.cmcmAccounts.ensureOnAdvertisersAccountsPage();
    await this.cmcmAccounts.searchAccounts(accountKey);
    const card = this.page.getByTestId(`advertiser-name-${accountKey}`).first();
    const visible = await card.isVisible({ timeout: 3000 }).catch(() => false);
    if (visible) {
      throw new Error(`Account "${accountKey}" should not be visible but was found on CMCM advertisers page`);
    }
  }

  async verifyAccountVisibleInCmcm(accountKey: string, displayName?: string): Promise<void> {
    await this.cmcmAccounts.ensureOnAdvertisersAccountsPage();
    await this.cmcmAccounts.searchAccounts(displayName ?? accountKey);
    await this.cmcmAccounts.assertAdvertiserCardVisible(accountKey, displayName);
  }

  async openCreatedAdvertiserInCmcm(accountKey: string, displayName?: string): Promise<void> {
    await this.cmcmAccounts.openAdvertiserCard(accountKey, displayName);
  }

  async verifyCampaignManagerFormFields(): Promise<void> {
    const nameOk = await this.addPage.advertiserAccountNameField().isVisible({ timeout: 10000 }).catch(() => false);
    const retailerOk = await this.page.getByText(/Select Retailer/i).isVisible({ timeout: 5000 }).catch(() => false);
    if (!nameOk && !retailerOk) {
      throw new Error('Campaign Manager form fields not visible (Advertiser Account Name / Select Retailer)');
    }
  }

  async verifyContentStudioFormFields(): Promise<void> {
    const nameOk = await this.addPage.accountNameField().isVisible({ timeout: 10000 }).catch(() => false);
    if (!nameOk) {
      const fb = await this.addPage.accountNameFieldFallback().isVisible({ timeout: 5000 }).catch(() => false);
      if (!fb) throw new Error('Account Name field not visible for Content Studio account type');
    }
  }

  async navigateToAddNewAccountFromAllAccounts(): Promise<void> {
    await this.manageAccounts.navigateToAddNewAccountPage();
  }

  getCmcmActions(): CmcmManageAccountsActions {
    return this.cmcmAccounts;
  }
}
